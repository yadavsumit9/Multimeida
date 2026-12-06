export type StorySlotPosition = 1 | 2 | 3;

export const CLIENT_STORY_SLOTS: readonly StorySlotPosition[] = [1, 2, 3] as const;

export const ALLOWED_VIDEO_MIME_TYPES = ["video/mp4", "video/webm"] as const;
export const ALLOWED_IMAGE_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;

export const DEFAULT_MAX_VIDEO_MB = 100;
export const DEFAULT_MAX_IMAGE_MB = 10;

export interface ClientStoryRecord {
  id: string;
  slotPosition: StorySlotPosition;
  episodeLabel: string;
  episodeTitle: string;
  clientName: string;
  businessName: string;
  designation: string;
  videoStoragePath: string | null;
  videoPublicUrl: string | null;
  thumbnailStoragePath: string | null;
  thumbnailPublicUrl: string | null;
  accessibleDescription: string;
  isPublished: boolean;
  updatedAt: string;
}

export interface ClientStoryUpdatePayload {
  episodeLabel: string;
  episodeTitle: string;
  clientName: string;
  businessName: string;
  designation: string;
  videoStoragePath: string | null;
  videoPublicUrl: string | null;
  thumbnailStoragePath: string | null;
  thumbnailPublicUrl: string | null;
  accessibleDescription: string;
  isPublished: boolean;
}

export interface StorageRuntimeInfo {
  provider: "supabase" | "local";
  authMode: "supabase" | "passcode" | "local-setup" | "local-login";
  maxVideoMb: number;
  maxImageMb: number;
}

export function parseStorySlot(raw: unknown): StorySlotPosition | null {
  const num = typeof raw === "number" ? raw : typeof raw === "string" ? Number(raw.trim()) : NaN;
  if (num === 1 || num === 2 || num === 3) return num;
  return null;
}

export function isSafeMediaUrl(url: string | null | undefined): boolean {
  if (!url) return true;
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith("/")) {
    return !trimmed.startsWith("//");
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function isSafeStoragePath(storagePath: string | null | undefined): boolean {
  if (!storagePath) return true;
  const trimmed = storagePath.trim();
  if (!trimmed) return true;
  if (trimmed.includes("..") || trimmed.startsWith("/") || trimmed.includes("\\")) {
    return false;
  }
  return /^[a-zA-Z0-9][a-zA-Z0-9._/-]{0,240}$/.test(trimmed);
}

function cleanString(value: unknown, maxLen: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLen) : "";
}

export function validateStoryUpdatePayload(
  input: unknown,
): { ok: true; data: ClientStoryUpdatePayload } | { ok: false; error: string } {
  if (typeof input !== "object" || input === null) {
    return { ok: false, error: "Invalid story update payload." };
  }
  const raw = input as Record<string, unknown>;

  const episodeLabel = cleanString(raw["episodeLabel"], 32);
  const episodeTitle = cleanString(raw["episodeTitle"], 120);
  const clientName = cleanString(raw["clientName"], 100);
  const businessName = cleanString(raw["businessName"], 120);
  const designation = cleanString(raw["designation"], 160);
  const accessibleDescription = cleanString(raw["accessibleDescription"], 400);
  const isPublished = typeof raw["isPublished"] === "boolean" ? raw["isPublished"] : true;

  const videoStoragePath = cleanString(raw["videoStoragePath"], 500) || null;
  const videoPublicUrl = cleanString(raw["videoPublicUrl"], 1000) || null;
  const thumbnailStoragePath = cleanString(raw["thumbnailStoragePath"], 500) || null;
  const thumbnailPublicUrl = cleanString(raw["thumbnailPublicUrl"], 1000) || null;

  if (!episodeLabel) {
    return { ok: false, error: "Episode label is required (for example, EP - 1)." };
  }
  if (!episodeTitle) {
    return { ok: false, error: "Episode title is required." };
  }
  if (!clientName) {
    return { ok: false, error: "Client name is required." };
  }
  if (!isSafeMediaUrl(videoPublicUrl)) {
    return { ok: false, error: "Video URL must be a valid relative path or HTTP(S) URL." };
  }
  if (!isSafeMediaUrl(thumbnailPublicUrl)) {
    return { ok: false, error: "Thumbnail URL must be a valid relative path or HTTP(S) URL." };
  }
  if (!isSafeStoragePath(videoStoragePath)) {
    return { ok: false, error: "Invalid video storage reference." };
  }
  if (!isSafeStoragePath(thumbnailStoragePath)) {
    return { ok: false, error: "Invalid thumbnail storage reference." };
  }

  return {
    ok: true,
    data: {
      episodeLabel,
      episodeTitle,
      clientName,
      businessName,
      designation,
      videoStoragePath,
      videoPublicUrl,
      thumbnailStoragePath,
      thumbnailPublicUrl,
      accessibleDescription,
      isPublished,
    },
  };
}

export type MediaKind = "video" | "thumbnail";

export function validateMediaUploadMeta(params: {
  kind: MediaKind;
  mimeType: string;
  sizeBytes: number;
  maxVideoMb?: number;
  maxImageMb?: number;
}): { ok: true; ext: string; normalizedMime: string } | { ok: false; error: string } {
  const maxVideoMb = params.maxVideoMb ?? DEFAULT_MAX_VIDEO_MB;
  const maxImageMb = params.maxImageMb ?? DEFAULT_MAX_IMAGE_MB;
  const normalizedMime = params.mimeType.trim().toLowerCase().split(";")[0] ?? "";

  if (!Number.isFinite(params.sizeBytes) || params.sizeBytes <= 0) {
    return { ok: false, error: "The selected file is empty." };
  }

  if (params.kind === "video") {
    const maxBytes = maxVideoMb * 1024 * 1024;
    if (params.sizeBytes > maxBytes) {
      return {
        ok: false,
        error: `Video file exceeds the ${maxVideoMb} MB limit. Please compress or trim the video and try again.`,
      };
    }
    if (normalizedMime === "video/mp4") return { ok: true, ext: "mp4", normalizedMime };
    if (normalizedMime === "video/webm") return { ok: true, ext: "webm", normalizedMime };
    return {
      ok: false,
      error: "Unsupported video format. Please upload an MP4 (H.264/AAC) or WebM video.",
    };
  }

  const maxBytes = maxImageMb * 1024 * 1024;
  if (params.sizeBytes > maxBytes) {
    return {
      ok: false,
      error: `Thumbnail image exceeds the ${maxImageMb} MB limit.`,
    };
  }
  if (normalizedMime === "image/jpeg" || normalizedMime === "image/jpg") {
    return { ok: true, ext: "jpg", normalizedMime: "image/jpeg" };
  }
  if (normalizedMime === "image/png") return { ok: true, ext: "png", normalizedMime };
  if (normalizedMime === "image/webp") return { ok: true, ext: "webp", normalizedMime };
  return {
    ok: false,
    error: "Unsupported thumbnail format. Please upload a JPG, PNG, or WebP image.",
  };
}

/**
 * Inspects leading binary magic bytes so spoofed files (for example, HTML or
 * executables renamed to .mp4 or .jpg) are rejected server-side.
 */
export function verifyMediaMagicBytes(bytes: Uint8Array, expectedExt: string): boolean {
  if (bytes.length < 12) return false;

  switch (expectedExt) {
    case "mp4": {
      // ISO Base Media File Format: bytes 4..7 equal ASCII "ftyp"
      return (
        bytes[4] === 0x66 && // f
        bytes[5] === 0x74 && // t
        bytes[6] === 0x79 && // y
        bytes[7] === 0x70 // p
      );
    }
    case "webm": {
      // EBML header: 1A 45 DF A3
      return bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3;
    }
    case "jpg": {
      return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    }
    case "png": {
      return (
        bytes[0] === 0x89 &&
        bytes[1] === 0x50 &&
        bytes[2] === 0x4e &&
        bytes[3] === 0x47 &&
        bytes[4] === 0x0d &&
        bytes[5] === 0x0a &&
        bytes[6] === 0x1a &&
        bytes[7] === 0x0a
      );
    }
    case "webp": {
      // RIFF....WEBP
      return (
        bytes[0] === 0x52 &&
        bytes[1] === 0x49 &&
        bytes[2] === 0x46 &&
        bytes[3] === 0x46 &&
        bytes[8] === 0x57 &&
        bytes[9] === 0x45 &&
        bytes[10] === 0x42 &&
        bytes[11] === 0x50
      );
    }
    default:
      return false;
  }
}

export function isValidMediaFilename(filename: string): boolean {
  return /^[a-z0-9][a-z0-9._-]{0,120}\.(mp4|webm|jpg|png|webp)$/.test(filename);
}

export function formatStoryRoleLine(designation: string, businessName: string): string {
  const cleanDesignation = designation.trim();
  const cleanBusiness = businessName.trim();
  if (cleanDesignation && cleanBusiness) {
    return `${cleanDesignation}, ${cleanBusiness}`;
  }
  return cleanDesignation || cleanBusiness;
}

export function createInitialSeedStories(): ClientStoryRecord[] {
  const now = new Date().toISOString();
  return [
    {
      id: "story-slot-1",
      slotPosition: 1,
      episodeLabel: "EP - 1",
      episodeTitle: "Zero to Brand",
      clientName: "Arjun Mehta",
      businessName: "D2C brand",
      designation: "Founder",
      videoStoragePath: null,
      videoPublicUrl: null,
      thumbnailStoragePath: null,
      thumbnailPublicUrl: null,
      accessibleDescription:
        "Client testimonial video featuring Arjun Mehta sharing brand growth with Multimedia Marketing.",
      isPublished: true,
      updatedAt: now,
    },
    {
      id: "story-slot-2",
      slotPosition: 2,
      episodeLabel: "EP - 2",
      episodeTitle: "Studio That Sells",
      clientName: "Riya Kapoor",
      businessName: "fashion studio",
      designation: "Owner",
      videoStoragePath: null,
      videoPublicUrl: null,
      thumbnailStoragePath: null,
      thumbnailPublicUrl: null,
      accessibleDescription:
        "Client testimonial video featuring Riya Kapoor on growing fashion studio sales.",
      isPublished: true,
      updatedAt: now,
    },
    {
      id: "story-slot-3",
      slotPosition: 3,
      episodeLabel: "EP - 3",
      episodeTitle: "Cafés on the Rise",
      clientName: "Vikram Shah",
      businessName: "café chain",
      designation: "Owner",
      videoStoragePath: null,
      videoPublicUrl: null,
      thumbnailStoragePath: null,
      thumbnailPublicUrl: null,
      accessibleDescription:
        "Client testimonial video featuring Vikram Shah on scaling local café footfall and digital reach.",
      isPublished: true,
      updatedAt: now,
    },
  ];
}
