import { useEffect, useState, type FormEvent } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { AlertCircle, ArrowLeft, Database, Loader2, Lock, LogOut, ShieldCheck } from "lucide-react";
import { StoryPreviewModal, type StoryPreviewDraft } from "@/components/admin/StoryPreviewModal";
import { StorySlotCard } from "@/components/admin/StorySlotCard";
import type { ClientStoryRecord, StorageRuntimeInfo } from "@/lib/client-stories";

export const Route = createFileRoute("/admin/client-stories")({
  head: () => ({
    meta: [
      { title: "Client Stories Admin | Multimedia Marketing" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ClientStoriesAdminPage,
});

function ClientStoriesAdminPage() {
  const queryClient = useQueryClient();

  const [runtime, setRuntime] = useState<StorageRuntimeInfo | null>(null);
  const [initializing, setInitializing] = useState(true);
  const [initError, setInitError] = useState<string | null>(null);

  // Kept strictly in React memory (never localStorage or sessionStorage)
  const [token, setToken] = useState<string | null>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [stories, setStories] = useState<ClientStoryRecord[]>([]);
  const [loadingStories, setLoadingStories] = useState(false);
  const [storiesError, setStoriesError] = useState<string | null>(null);
  const [previewDraft, setPreviewDraft] = useState<StoryPreviewDraft | null>(null);

  useEffect(() => {
    let active = true;
    async function loadRuntime() {
      try {
        const res = await fetch("/api/admin/auth", { cache: "no-store" });
        const json = (await res.json()) as {
          ok?: boolean;
          runtime?: StorageRuntimeInfo;
          error?: string;
        };
        if (!active) return;
        if (!res.ok || !json.ok || !json.runtime) {
          setInitError(json.error || "Could not connect to admin authentication service.");
        } else {
          setRuntime(json.runtime);
        }
      } catch {
        if (active) setInitError("Could not reach the server to verify admin configuration.");
      } finally {
        if (active) setInitializing(false);
      }
    }
    void loadRuntime();
    return () => {
      active = false;
    };
  }, []);

  const fetchAdminStories = async (authToken: string) => {
    setLoadingStories(true);
    setStoriesError(null);
    try {
      const res = await fetch("/api/admin/stories", {
        headers: { Authorization: `Bearer ${authToken}` },
        cache: "no-store",
      });
      if (res.status === 401 || res.status === 403) {
        setToken(null);
        setAuthError("Your session expired. Please sign in again.");
        return;
      }
      const json = (await res.json()) as {
        ok?: boolean;
        stories?: ClientStoryRecord[];
        runtime?: StorageRuntimeInfo;
        error?: string;
      };
      if (!res.ok || !json.ok || !Array.isArray(json.stories)) {
        setStoriesError(json.error || "Could not load client stories.");
        return;
      }
      setStories(json.stories);
      if (json.runtime) setRuntime(json.runtime);
    } catch {
      setStoriesError("Network error while loading stories.");
    } finally {
      setLoadingStories(false);
    }
  };

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!runtime || authSubmitting) return;
    setAuthError(null);

    const isSetup = runtime.authMode === "local-setup";
    if (isSetup) {
      if (password.length < 8) {
        setAuthError("Administrator password must be at least 8 characters long.");
        return;
      }
      if (password !== confirmPassword) {
        setAuthError("Passwords do not match.");
        return;
      }
    }

    setAuthSubmitting(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: isSetup ? "setup" : "login",
          email: runtime.authMode === "supabase" ? email.trim() : undefined,
          password,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        token?: string;
        runtime?: StorageRuntimeInfo;
        error?: string;
      };
      if (!res.ok || !json.ok || !json.token) {
        setAuthError(json.error || "Authentication failed. Please check your credentials.");
        return;
      }

      if (json.runtime) setRuntime(json.runtime);
      setPassword("");
      setConfirmPassword("");
      setToken(json.token);
      await fetchAdminStories(json.token);
    } catch {
      setAuthError("Could not reach the authentication server.");
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleSignOut = () => {
    setToken(null);
    setStories([]);
    setPreviewDraft(null);
    setAuthError(null);
  };

  const handleStorySaved = (updated: ClientStoryRecord) => {
    setStories((prev) =>
      prev.map((item) => (item.slotPosition === updated.slotPosition ? updated : item)),
    );
    void queryClient.invalidateQueries({ queryKey: ["client-stories"] });
  };

  return (
    <div className="min-h-screen bg-muted/60 text-foreground">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 md:px-8">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <span className="text-base font-semibold tracking-[-0.02em] whitespace-nowrap">
              Client Stories Admin
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              hash="stories"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              View Live Site
            </Link>
            {token && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-navy px-3.5 text-xs font-medium text-navy-foreground transition-colors hover:bg-primary whitespace-nowrap"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-5 py-8 md:px-8 md:py-12">
        {initializing ? (
          <div className="flex min-h-[320px] items-center justify-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin text-primary" />
            Checking administrator access…
          </div>
        ) : initError || !runtime ? (
          <div
            role="alert"
            className="mx-auto max-w-lg rounded-2xl border border-destructive/30 bg-background p-6 text-sm text-destructive"
          >
            {initError || "Admin panel configuration could not be loaded."}
          </div>
        ) : !token ? (
          /* Protected Sign-In / First-Run Setup Gate */
          <div className="mx-auto max-w-md rounded-3xl border border-border bg-background p-6 shadow-soft md:p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Lock className="h-5 w-5" />
            </div>

            <h1 className="mt-5 text-2xl font-semibold tracking-[-0.02em] text-foreground">
              {runtime.authMode === "local-setup"
                ? "Set Up Administrator Access"
                : "Administrator Sign In"}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {runtime.authMode === "local-setup"
                ? "Create a strong administrator password to lock Client Stories editing. This one-time setup cannot be repeated once claimed."
                : runtime.authMode === "supabase"
                  ? "Sign in with your authorized Supabase administrator account to manage the three Client Stories video slots."
                  : "Enter your administrator password to upload videos, update thumbnails, and publish Client Stories."}
            </p>

            <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
              {runtime.authMode === "supabase" && (
                <div>
                  <label
                    htmlFor="admin-email"
                    className="block text-xs font-medium text-foreground"
                  >
                    Administrator Email
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    required
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@multimediamarketing.in"
                    className="mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-medium text-foreground"
                >
                  {runtime.authMode === "local-setup"
                    ? "Create Administrator Password"
                    : "Administrator Password"}
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  minLength={runtime.authMode === "local-setup" ? 8 : 1}
                  autoComplete={
                    runtime.authMode === "local-setup" ? "new-password" : "current-password"
                  }
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={
                    runtime.authMode === "local-setup" ? "Minimum 8 characters" : "Enter password"
                  }
                  className="mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary"
                />
              </div>

              {runtime.authMode === "local-setup" && (
                <div>
                  <label
                    htmlFor="admin-confirm-password"
                    className="block text-xs font-medium text-foreground"
                  >
                    Confirm Password
                  </label>
                  <input
                    id="admin-confirm-password"
                    type="password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary"
                  />
                </div>
              )}

              {authError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-xs text-destructive"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-primary transition-all hover:brightness-105 disabled:opacity-60"
              >
                {authSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Verifying…
                  </>
                ) : runtime.authMode === "local-setup" ? (
                  "Save Password & Enter Admin"
                ) : (
                  "Sign In"
                )}
              </button>
            </form>

            <div className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
              {runtime.provider === "supabase" ? (
                <span>Connected to Supabase Cloud database &amp; media storage.</span>
              ) : (
                <span>
                  Running with persistent local server storage. For production cloud deployment,
                  configure <code className="text-foreground">SUPABASE_URL</code>,{" "}
                  <code className="text-foreground">SUPABASE_PUBLISHABLE_KEY</code>, and{" "}
                  <code className="text-foreground">SUPABASE_SERVICE_ROLE_KEY</code> and apply the
                  included Client Stories SQL migration.
                </span>
              )}
            </div>
          </div>
        ) : (
          /* Authenticated 3-Slot Management Dashboard */
          <div className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-primary">Multimedia Marketing CMS</p>
                <h1 className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-foreground">
                  Manage Client Stories
                </h1>
                <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
                  Upload or replace videos, update 9:16 portrait thumbnails, and edit titles or
                  client details for all three permanent homepage story slots.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Database className="h-4 w-4 text-primary" />
                <span>
                  {runtime.provider === "supabase"
                    ? "Supabase Cloud Storage Active"
                    : "Local Server Persistence Active"}
                </span>
                <span aria-hidden="true">·</span>
                <span>3 Permanent Slots</span>
              </div>
            </div>

            {runtime.provider === "local" && (
              <div className="rounded-2xl border border-border bg-background p-4 text-xs leading-relaxed text-muted-foreground">
                <strong className="font-semibold text-foreground">Storage Notice:</strong> Videos
                and story updates are currently persisted to the server&apos;s local storage
                directory so changes survive refreshes and restarts in this environment. When
                deploying to cloud hosting, connect Supabase (
                <code className="text-foreground">SUPABASE_URL</code>,{" "}
                <code className="text-foreground">SUPABASE_PUBLISHABLE_KEY</code>,{" "}
                <code className="text-foreground">SUPABASE_SERVICE_ROLE_KEY</code>) and run{" "}
                <code className="text-foreground">
                  supabase/migrations/20261206000000_client_stories.sql
                </code>{" "}
                to store files permanently in Supabase Storage across deployments.
              </div>
            )}

            {loadingStories ? (
              <div className="flex min-h-[240px] items-center justify-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                Loading the three Client Stories…
              </div>
            ) : storiesError ? (
              <div
                role="alert"
                className="rounded-2xl border border-destructive/30 bg-background p-5 text-sm text-destructive"
              >
                {storiesError}
              </div>
            ) : (
              <div className="space-y-6">
                {stories.map((story) => (
                  <StorySlotCard
                    key={story.slotPosition}
                    story={story}
                    token={token}
                    runtime={runtime}
                    onSaved={handleStorySaved}
                    onPreview={setPreviewDraft}
                    onAuthExpired={() => {
                      setToken(null);
                      setAuthError("Your session expired. Please sign in again.");
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <StoryPreviewModal draft={previewDraft} onClose={() => setPreviewDraft(null)} />
    </div>
  );
}
