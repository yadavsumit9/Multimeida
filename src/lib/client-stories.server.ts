import crypto from "node:crypto";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import {
  CLIENT_STORY_SLOTS,
  DEFAULT_MAX_IMAGE_MB,
  DEFAULT_MAX_VIDEO_MB,
  createInitialSeedStories,
  isValidMediaFilename,
  validateMediaUploadMeta,
  verifyMediaMagicBytes,
  type ClientStoryRecord,
  type ClientStoryUpdatePayload,
  type MediaKind,
  type StorageRuntimeInfo,
  type StorySlotPosition,
} from "./client-stories";

const SUPABASE_BUCKET = "client-stories-media";
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;

// In-memory random fallback signing secret when ADMIN_SESSION_SECRET is unset
const EPHEMERAL_SESSION_KEY = crypto.randomBytes(32);

interface StoredAdminAuth {
  saltHex: string;
  hashHex: string;
  createdAt: string;
}

interface SupabaseStoryRow {
  id: string;
  slot_position: number;
  episode_label: string;
  episode_title: string;
  client_name: string;
  business_name: string;
  designation: string;
  video_storage_path: string | null;
  video_public_url: string | null;
  thumbnail_storage_path: string | null;
  thumbnail_public_url: string | null;
  accessible_description: string | null;
  is_published: boolean;
  updated_at: string;
}

function getDataDir(): string {
  return path.resolve(process.cwd(), ".data", "client-stories");
}

function getMediaDir(): string {
  return path.resolve(getDataDir(), "media");
}

function getStoriesFilePath(): string {
  return path.resolve(getDataDir(), "stories.json");
}

function getAdminAuthFilePath(): string {
  return path.resolve(getDataDir(), "admin-auth.json");
}

function parsePositiveInt(raw: string | undefined, fallback: number): number {
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? Math.min(Math.round(n), 500) : fallback;
}

export function getUploadLimits(): { maxVideoMb: number; maxImageMb: number } {
  return {
    maxVideoMb: parsePositiveInt(process.env["MAX_STORY_VIDEO_MB"], DEFAULT_MAX_VIDEO_MB),
    maxImageMb: parsePositiveInt(process.env["MAX_STORY_IMAGE_MB"], DEFAULT_MAX_IMAGE_MB),
  };
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env["SUPABASE_URL"] &&
    process.env["SUPABASE_PUBLISHABLE_KEY"] &&
    process.env["SUPABASE_SERVICE_ROLE_KEY"],
  );
}

function getConfiguredEnvPasscode(): string | null {
  const val = process.env["ADMIN_PASSCODE"]?.trim();
  return val && val.length > 0 ? val : null;
}

function getSigningKey(): Buffer {
  const configured = process.env["ADMIN_SESSION_SECRET"]?.trim();
  if (configured && configured.length >= 16) {
    return crypto.createHash("sha256").update(configured).digest();
  }
  return EPHEMERAL_SESSION_KEY;
}

function createSupabaseServiceClient() {
  const url = process.env["SUPABASE_URL"]!;
  const key = process.env["SUPABASE_SERVICE_ROLE_KEY"]!;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function createSupabaseAnonClient() {
  const url = process.env["SUPABASE_URL"]!;
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

async function ensureLocalDirs(): Promise<void> {
  await fsp.mkdir(getMediaDir(), { recursive: true });
}

async function readLocalAdminAuth(): Promise<StoredAdminAuth | null> {
  try {
    const raw = await fsp.readFile(getAdminAuthFilePath(), "utf8");
    const parsed = JSON.parse(raw) as Partial<StoredAdminAuth>;
    if (typeof parsed.saltHex === "string" && typeof parsed.hashHex === "string") {
      return {
        saltHex: parsed.saltHex,
        hashHex: parsed.hashHex,
        createdAt:
          typeof parsed.createdAt === "string" ? parsed.createdAt : new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export async function getAdminRuntimeInfo(): Promise<StorageRuntimeInfo> {
  const { maxVideoMb, maxImageMb } = getUploadLimits();
  const provider = isSupabaseConfigured() ? "supabase" : "local";

  if (getConfiguredEnvPasscode()) {
    return { provider, authMode: "passcode", maxVideoMb, maxImageMb };
  }
  if (provider === "supabase") {
    return { provider, authMode: "supabase", maxVideoMb, maxImageMb };
  }
  const claimed = await readLocalAdminAuth();
  return {
    provider,
    authMode: claimed ? "local-login" : "local-setup",
    maxVideoMb,
    maxImageMb,
  };
}

function signAdminSessionToken(subject: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      sub: subject,
      role: "admin",
      exp: Date.now() + SESSION_TTL_MS,
      nonce: crypto.randomBytes(12).toString("hex"),
    }),
  ).toString("base64url");
  const signature = crypto
    .createHmac("sha256", getSigningKey())
    .update(payload)
    .digest("base64url");
  return `mm1.${payload}.${signature}`;
}

function verifyLocalSessionToken(token: string): { sub: string; role: "admin" } | null {
  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== "mm1") return null;
  const [, payload, sig] = parts;
  if (!payload || !sig) return null;

  const expected = crypto.createHmac("sha256", getSigningKey()).update(payload).digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      sub?: unknown;
      role?: unknown;
      exp?: unknown;
    };
    if (
      typeof decoded.sub === "string" &&
      decoded.role === "admin" &&
      typeof decoded.exp === "number" &&
      decoded.exp > Date.now()
    ) {
      return { sub: decoded.sub, role: "admin" };
    }
    return null;
  } catch {
    return null;
  }
}

function timingSafeStringEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a).digest();
  const hashB = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export async function claimInitialAdminPassword(
  password: string,
): Promise<{ ok: true; token: string } | { ok: false; status: number; error: string }> {
  if (getConfiguredEnvPasscode()) {
    return {
      ok: false,
      status: 409,
      error: "Administrator access is managed by server environment configuration.",
    };
  }
  if (isSupabaseConfigured()) {
    return {
      ok: false,
      status: 409,
      error: "Administrator access is managed through Supabase Auth.",
    };
  }
  if (password.length < 8 || password.length > 128) {
    return {
      ok: false,
      status: 400,
      error: "Choose an administrator password between 8 and 128 characters.",
    };
  }

  await ensureLocalDirs();
  const salt = crypto.randomBytes(16);
  const derived = crypto.scryptSync(password, salt, 64);
  const record: StoredAdminAuth = {
    saltHex: salt.toString("hex"),
    hashHex: derived.toString("hex"),
    createdAt: new Date().toISOString(),
  };

  try {
    // Exclusive write ('wx') atomically guarantees one-time first-run claim
    await fsp.writeFile(getAdminAuthFilePath(), JSON.stringify(record, null, 2), {
      encoding: "utf8",
      mode: 0o600,
      flag: "wx",
    });
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "EEXIST") {
      return {
        ok: false,
        status: 409,
        error: "An administrator password has already been configured. Please sign in.",
      };
    }
    throw err;
  }

  return { ok: true, token: signAdminSessionToken("local-admin") };
}

export async function authenticateAdminLogin(input: {
  email?: string;
  password: string;
}): Promise<{ ok: true; token: string } | { ok: false; status: number; error: string }> {
  const password = input.password ?? "";
  if (!password) {
    return { ok: false, status: 400, error: "Please enter your administrator password." };
  }

  // 1. Configured server ADMIN_PASSCODE always takes priority
  const envPasscode = getConfiguredEnvPasscode();
  if (envPasscode) {
    if (!timingSafeStringEqual(password, envPasscode)) {
      return { ok: false, status: 401, error: "Invalid administrator credentials." };
    }
    return { ok: true, token: signAdminSessionToken("env-admin") };
  }

  // 2. Supabase Auth + admin_users role check when Supabase is configured
  if (isSupabaseConfigured()) {
    const email = (input.email ?? "").trim();
    if (!email) {
      return { ok: false, status: 400, error: "Please enter your administrator email address." };
    }
    const anonClient = createSupabaseAnonClient();
    const { data, error } = await anonClient.auth.signInWithPassword({ email, password });
    if (error || !data.session?.access_token || !data.user) {
      return { ok: false, status: 401, error: "Invalid administrator email or password." };
    }

    const adminClient = createSupabaseServiceClient();
    const { data: roleRow } = await adminClient
      .from("admin_users")
      .select("role")
      .eq("user_id", data.user.id)
      .eq("role", "admin")
      .maybeSingle();

    if (!roleRow) {
      return {
        ok: false,
        status: 403,
        error: "Your account does not have administrator editing permissions.",
      };
    }

    return { ok: true, token: data.session.access_token };
  }

  // 3. Local claimed scrypt password hash
  const stored = await readLocalAdminAuth();
  if (!stored) {
    return {
      ok: false,
      status: 409,
      error: "Administrator password is not set up yet. Complete first-run setup first.",
    };
  }

  const salt = Buffer.from(stored.saltHex, "hex");
  const expectedHash = Buffer.from(stored.hashHex, "hex");
  const derived = crypto.scryptSync(password, salt, 64);

  if (derived.length !== expectedHash.length || !crypto.timingSafeEqual(derived, expectedHash)) {
    return { ok: false, status: 401, error: "Invalid administrator password." };
  }

  return { ok: true, token: signAdminSessionToken("local-admin") };
}

export async function verifyAdminRequest(
  request: Request,
): Promise<
  { ok: true; adminId: string; role: "admin" } | { ok: false; status: number; error: string }
> {
  const authHeader = request.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return { ok: false, status: 401, error: "Unauthorized: administrator sign-in required." };
  }

  const token = authHeader.slice("Bearer ".length).trim();
  if (!token) {
    return { ok: false, status: 401, error: "Unauthorized: missing session token." };
  }

  // Local signed session token (used for ADMIN_PASSCODE or claimed local admin)
  if (token.startsWith("mm1.")) {
    const verified = verifyLocalSessionToken(token);
    if (!verified) {
      return { ok: false, status: 401, error: "Session expired or invalid. Please sign in again." };
    }
    return { ok: true, adminId: verified.sub, role: "admin" };
  }

  // Supabase JWT verified server-side against auth + admin_users role table
  if (isSupabaseConfigured()) {
    const anonClient = createSupabaseAnonClient();
    const { data: userData, error } = await anonClient.auth.getUser(token);
    if (error || !userData?.user) {
      return { ok: false, status: 401, error: "Session expired or invalid. Please sign in again." };
    }

    const adminClient = createSupabaseServiceClient();
    const { data: roleRow } = await adminClient
      .from("admin_users")
      .select("role")
      .eq("user_id", userData.user.id)
      .eq("role", "admin")
      .maybeSingle();

    if (!roleRow) {
      return {
        ok: false,
        status: 403,
        error: "Forbidden: administrator role required to edit client stories.",
      };
    }

    return { ok: true, adminId: userData.user.id, role: "admin" };
  }

  return { ok: false, status: 401, error: "Unauthorized: invalid session token." };
}

function mapSupabaseRow(row: SupabaseStoryRow): ClientStoryRecord {
  const slot = row.slot_position === 1 || row.slot_position === 2 ? row.slot_position : 3;
  return {
    id: row.id,
    slotPosition: slot,
    episodeLabel: row.episode_label,
    episodeTitle: row.episode_title,
    clientName: row.client_name,
    businessName: row.business_name ?? "",
    designation: row.designation ?? "",
    videoStoragePath: row.video_storage_path,
    videoPublicUrl: row.video_public_url,
    thumbnailStoragePath: row.thumbnail_storage_path,
    thumbnailPublicUrl: row.thumbnail_public_url,
    accessibleDescription: row.accessible_description ?? "",
    isPublished: row.is_published,
    updatedAt: row.updated_at,
  };
}

function normalizeThreeSlots(records: ClientStoryRecord[]): ClientStoryRecord[] {
  const seeds = createInitialSeedStories();
  const bySlot = new Map<StorySlotPosition, ClientStoryRecord>();
  for (const r of records) {
    if (r.slotPosition === 1 || r.slotPosition === 2 || r.slotPosition === 3) {
      bySlot.set(r.slotPosition, r);
    }
  }
  return CLIENT_STORY_SLOTS.map((slot) => bySlot.get(slot) ?? seeds[slot - 1]!);
}

async function readLocalStories(): Promise<ClientStoryRecord[]> {
  await ensureLocalDirs();
  const filePath = getStoriesFilePath();
  try {
    const raw = await fsp.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw) as ClientStoryRecord[];
    if (Array.isArray(parsed)) {
      return normalizeThreeSlots(parsed);
    }
  } catch {
    // Initialize seed stories on first read
  }
  const initial = createInitialSeedStories();
  await writeLocalStoriesAtomic(initial);
  return initial;
}

async function writeLocalStoriesAtomic(stories: ClientStoryRecord[]): Promise<void> {
  await ensureLocalDirs();
  const filePath = getStoriesFilePath();
  const tmpPath = `${filePath}.${crypto.randomBytes(6).toString("hex")}.tmp`;
  await fsp.writeFile(tmpPath, JSON.stringify(stories, null, 2), "utf8");
  await fsp.rename(tmpPath, filePath);
}

export async function listAllClientStories(): Promise<ClientStoryRecord[]> {
  if (isSupabaseConfigured()) {
    const adminClient = createSupabaseServiceClient();
    const { data, error } = await adminClient
      .from("client_stories")
      .select("*")
      .in("slot_position", [1, 2, 3])
      .order("slot_position", { ascending: true });

    if (error) {
      console.error("[client-stories] Supabase read failed:", error.message);
      throw new Error("Could not load client stories from Supabase.");
    }
    return normalizeThreeSlots(((data ?? []) as SupabaseStoryRow[]).map(mapSupabaseRow));
  }

  return readLocalStories();
}

export async function listPublishedClientStories(): Promise<ClientStoryRecord[]> {
  if (isSupabaseConfigured()) {
    const anonClient = createSupabaseAnonClient();
    const { data, error } = await anonClient
      .from("client_stories")
      .select("*")
      .eq("is_published", true)
      .in("slot_position", [1, 2, 3])
      .order("slot_position", { ascending: true });

    if (error) {
      console.error("[client-stories] Supabase public read failed:", error.message);
      throw new Error("Could not load published client stories.");
    }
    return ((data ?? []) as SupabaseStoryRow[]).map(mapSupabaseRow);
  }

  const all = await readLocalStories();
  return all.filter((s) => s.isPublished);
}

async function deleteStoredMediaObject(storagePath: string): Promise<void> {
  if (!storagePath) return;

  if (isSupabaseConfigured()) {
    const adminClient = createSupabaseServiceClient();
    const { error } = await adminClient.storage.from(SUPABASE_BUCKET).remove([storagePath]);
    if (error) {
      console.error("[client-stories] Old Supabase media cleanup failed:", error.message);
    }
    return;
  }

  // Local media deletion with strict filename & directory confinement
  if (!isValidMediaFilename(storagePath)) return;
  const mediaDir = getMediaDir();
  const resolved = path.resolve(mediaDir, storagePath);
  if (!resolved.startsWith(mediaDir + path.sep)) return;
  try {
    await fsp.unlink(resolved);
  } catch {
    // Ignore already-deleted files
  }
}

export async function saveClientStorySlot(
  slot: StorySlotPosition,
  payload: ClientStoryUpdatePayload,
): Promise<ClientStoryRecord> {
  const existingStories = await listAllClientStories();
  const previous = existingStories.find((s) => s.slotPosition === slot);
  const now = new Date().toISOString();

  let saved: ClientStoryRecord;

  if (isSupabaseConfigured()) {
    const adminClient = createSupabaseServiceClient();
    const { data, error } = await adminClient
      .from("client_stories")
      .upsert(
        {
          slot_position: slot,
          episode_label: payload.episodeLabel,
          episode_title: payload.episodeTitle,
          client_name: payload.clientName,
          business_name: payload.businessName,
          designation: payload.designation,
          video_storage_path: payload.videoStoragePath,
          video_public_url: payload.videoPublicUrl,
          thumbnail_storage_path: payload.thumbnailStoragePath,
          thumbnail_public_url: payload.thumbnailPublicUrl,
          accessible_description: payload.accessibleDescription,
          is_published: payload.isPublished,
          updated_at: now,
        },
        { onConflict: "slot_position" },
      )
      .select("*")
      .single();

    if (error || !data) {
      console.error("[client-stories] Supabase save failed:", error?.message);
      throw new Error("Could not save story changes to Supabase.");
    }
    saved = mapSupabaseRow(data as SupabaseStoryRow);
  } else {
    saved = {
      id: previous?.id ?? `story-slot-${slot}`,
      slotPosition: slot,
      episodeLabel: payload.episodeLabel,
      episodeTitle: payload.episodeTitle,
      clientName: payload.clientName,
      businessName: payload.businessName,
      designation: payload.designation,
      videoStoragePath: payload.videoStoragePath,
      videoPublicUrl: payload.videoPublicUrl,
      thumbnailStoragePath: payload.thumbnailStoragePath,
      thumbnailPublicUrl: payload.thumbnailPublicUrl,
      accessibleDescription: payload.accessibleDescription,
      isPublished: payload.isPublished,
      updatedAt: now,
    };

    const nextStories = existingStories.map((s) => (s.slotPosition === slot ? saved : s));
    await writeLocalStoriesAtomic(normalizeThreeSlots(nextStories));
  }

  // Only clean up superseded files AFTER the updated story record has been durably saved.
  const otherPaths = new Set<string>();
  for (const s of existingStories) {
    if (s.slotPosition !== slot) {
      if (s.videoStoragePath) otherPaths.add(s.videoStoragePath);
      if (s.thumbnailStoragePath) otherPaths.add(s.thumbnailStoragePath);
    }
  }

  if (
    previous?.videoStoragePath &&
    previous.videoStoragePath !== saved.videoStoragePath &&
    !otherPaths.has(previous.videoStoragePath)
  ) {
    await deleteStoredMediaObject(previous.videoStoragePath);
  }
  if (
    previous?.thumbnailStoragePath &&
    previous.thumbnailStoragePath !== saved.thumbnailStoragePath &&
    !otherPaths.has(previous.thumbnailStoragePath)
  ) {
    await deleteStoredMediaObject(previous.thumbnailStoragePath);
  }

  return saved;
}

export async function storeStoryMediaUpload(params: {
  slot: StorySlotPosition;
  kind: MediaKind;
  file: File;
}): Promise<
  | {
      ok: true;
      storagePath: string;
      publicUrl: string;
      contentType: string;
      sizeBytes: number;
    }
  | { ok: false; status: number; error: string }
> {
  const { maxVideoMb, maxImageMb } = getUploadLimits();
  const metaCheck = validateMediaUploadMeta({
    kind: params.kind,
    mimeType: params.file.type || "",
    sizeBytes: params.file.size,
    maxVideoMb,
    maxImageMb,
  });

  if (!metaCheck.ok) {
    return { ok: false, status: 400, error: metaCheck.error };
  }

  const arrayBuffer = await params.file.arrayBuffer();
  const bytes = new Uint8Array(arrayBuffer);

  if (!verifyMediaMagicBytes(bytes, metaCheck.ext)) {
    return {
      ok: false,
      status: 400,
      error:
        params.kind === "video"
          ? "The uploaded file's binary contents do not match a valid MP4 or WebM video."
          : "The uploaded file's binary contents do not match a valid JPG, PNG, or WebP image.",
    };
  }

  const safeFilename = `slot-${params.slot}-${params.kind}-${Date.now()}-${crypto.randomBytes(6).toString("hex")}.${metaCheck.ext}`;

  if (isSupabaseConfigured()) {
    const adminClient = createSupabaseServiceClient();
    const objectPath = `stories/${safeFilename}`;
    const { error } = await adminClient.storage.from(SUPABASE_BUCKET).upload(objectPath, bytes, {
      contentType: metaCheck.normalizedMime,
      cacheControl: "31536000",
      upsert: false,
    });

    if (error) {
      console.error("[client-stories] Supabase storage upload failed:", error.message);
      return {
        ok: false,
        status: 500,
        error:
          "Failed to upload media to Supabase Storage. Please verify the client-stories-media bucket exists.",
      };
    }

    const { data: publicUrlData } = adminClient.storage
      .from(SUPABASE_BUCKET)
      .getPublicUrl(objectPath);

    return {
      ok: true,
      storagePath: objectPath,
      publicUrl: publicUrlData.publicUrl,
      contentType: metaCheck.normalizedMime,
      sizeBytes: bytes.byteLength,
    };
  }

  // Persistent local server media directory
  await ensureLocalDirs();
  const mediaDir = getMediaDir();
  const targetPath = path.resolve(mediaDir, safeFilename);
  if (!targetPath.startsWith(mediaDir + path.sep)) {
    return { ok: false, status: 400, error: "Invalid storage destination." };
  }
  await fsp.writeFile(targetPath, bytes);

  return {
    ok: true,
    storagePath: safeFilename,
    publicUrl: `/api/media/${safeFilename}`,
    contentType: metaCheck.normalizedMime,
    sizeBytes: bytes.byteLength,
  };
}

function contentTypeForExt(filename: string): string {
  const ext = path.extname(filename).toLowerCase();
  switch (ext) {
    case ".mp4":
      return "video/mp4";
    case ".webm":
      return "video/webm";
    case ".jpg":
      return "image/jpeg";
    case ".png":
      return "image/png";
    case ".webp":
      return "image/webp";
    default:
      return "application/octet-stream";
  }
}

export async function serveLocalMediaResponse(
  filename: string,
  request: Request,
): Promise<Response> {
  if (!isValidMediaFilename(filename)) {
    return new Response("Not found", { status: 404 });
  }

  const mediaDir = getMediaDir();
  const resolved = path.resolve(mediaDir, filename);
  if (!resolved.startsWith(mediaDir + path.sep)) {
    return new Response("Not found", { status: 404 });
  }

  let stat: fs.Stats;
  try {
    stat = await fsp.stat(resolved);
    if (!stat.isFile()) return new Response("Not found", { status: 404 });
  } catch {
    return new Response("Not found", { status: 404 });
  }

  const totalSize = stat.size;
  const contentType = contentTypeForExt(filename);
  const rangeHeader = request.headers.get("range");

  if (rangeHeader) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
    if (!match) {
      return new Response("Invalid range", {
        status: 416,
        headers: { "Content-Range": `bytes */${totalSize}` },
      });
    }
    const start = match[1] ? Number(match[1]) : 0;
    const end = match[2] ? Math.min(Number(match[2]), totalSize - 1) : totalSize - 1;
    if (
      !Number.isFinite(start) ||
      !Number.isFinite(end) ||
      start < 0 ||
      start > end ||
      start >= totalSize
    ) {
      return new Response("Range not satisfiable", {
        status: 416,
        headers: { "Content-Range": `bytes */${totalSize}` },
      });
    }

    const chunkSize = end - start + 1;
    const handle = await fsp.open(resolved, "r");
    try {
      const buffer = Buffer.alloc(chunkSize);
      await handle.read(buffer, 0, chunkSize, start);
      return new Response(buffer, {
        status: 206,
        headers: {
          "Content-Type": contentType,
          "Content-Length": String(chunkSize),
          "Content-Range": `bytes ${start}-${end}/${totalSize}`,
          "Accept-Ranges": "bytes",
          "Cache-Control": "public, max-age=31536000, immutable",
          "X-Content-Type-Options": "nosniff",
        },
      });
    } finally {
      await handle.close();
    }
  }

  const data = await fsp.readFile(resolved);
  return new Response(data, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Content-Length": String(totalSize),
      "Accept-Ranges": "bytes",
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
