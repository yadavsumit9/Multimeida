import { useEffect, useRef, useState, type DragEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  Film,
  Image as ImageIcon,
  Loader2,
  Save,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import {
  formatStoryRoleLine,
  validateMediaUploadMeta,
  type ClientStoryRecord,
  type MediaKind,
  type StorageRuntimeInfo,
} from "@/lib/client-stories";
import { getStoryThumbnailSrc } from "@/lib/story-thumbnails";
import type { StoryPreviewDraft } from "./StoryPreviewModal";

interface UploadResult {
  storagePath: string;
  publicUrl: string;
  contentType: string;
  sizeBytes: number;
}

interface StorySlotCardProps {
  story: ClientStoryRecord;
  token: string;
  runtime: StorageRuntimeInfo;
  onSaved: (updated: ClientStoryRecord) => void;
  onPreview: (draft: StoryPreviewDraft) => void;
  onAuthExpired: () => void;
}

function uploadFileWithProgress(params: {
  slot: number;
  kind: MediaKind;
  file: File;
  token: string;
  onProgress: (percent: number) => void;
  onXhrCreated: (xhr: XMLHttpRequest) => void;
}): Promise<UploadResult> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    params.onXhrCreated(xhr);

    xhr.open("POST", "/api/admin/upload");
    xhr.setRequestHeader("Authorization", `Bearer ${params.token}`);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && event.total > 0) {
        const pct = Math.min(99, Math.round((event.loaded / event.total) * 100));
        params.onProgress(pct);
      }
    };

    xhr.onload = () => {
      let parsed: { ok?: boolean; error?: string } & Partial<UploadResult> = {};
      try {
        parsed = JSON.parse(xhr.responseText) as typeof parsed;
      } catch {
        // Non-JSON response
      }

      if (xhr.status === 401 || xhr.status === 403) {
        reject(new Error("AUTH_EXPIRED"));
        return;
      }
      if (
        xhr.status >= 200 &&
        xhr.status < 300 &&
        parsed.ok &&
        parsed.publicUrl &&
        parsed.storagePath
      ) {
        params.onProgress(100);
        resolve({
          storagePath: parsed.storagePath,
          publicUrl: parsed.publicUrl,
          contentType: parsed.contentType ?? params.file.type,
          sizeBytes: parsed.sizeBytes ?? params.file.size,
        });
        return;
      }
      reject(
        new Error(parsed.error || `Upload failed (${xhr.status}). Existing media is preserved.`),
      );
    };

    xhr.onerror = () => {
      reject(
        new Error("Network error during upload. Your previously published video is unchanged."),
      );
    };

    xhr.onabort = () => {
      reject(new Error("UPLOAD_CANCELLED"));
    };

    const formData = new FormData();
    formData.append("slot", String(params.slot));
    formData.append("kind", params.kind);
    formData.append("file", params.file);
    xhr.send(formData);
  });
}

async function captureFrameFromVideoUrl(videoUrl: string): Promise<File> {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.crossOrigin = "anonymous";
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.src = videoUrl;

    const cleanup = () => {
      video.pause();
      video.removeAttribute("src");
      video.load();
    };

    video.onerror = () => {
      cleanup();
      reject(new Error("Could not read frames from this video. Upload a thumbnail image instead."));
    };

    video.onloadeddata = () => {
      const targetTime = Number.isFinite(video.duration) && video.duration > 1 ? 0.5 : 0;
      try {
        video.currentTime = targetTime;
      } catch {
        video.currentTime = 0;
      }
    };

    video.onseeked = () => {
      try {
        const vw = video.videoWidth || 720;
        const vh = video.videoHeight || 1280;
        const targetW = 720;
        const targetH = 1280;
        const canvas = document.createElement("canvas");
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas unavailable");

        // Cover-crop centered to 9:16 portrait ratio
        const sourceRatio = vw / vh;
        const targetRatio = targetW / targetH;
        let sx = 0;
        let sy = 0;
        let sw = vw;
        let sh = vh;
        if (sourceRatio > targetRatio) {
          sw = vh * targetRatio;
          sx = (vw - sw) / 2;
        } else {
          sh = vw / targetRatio;
          sy = (vh - sh) / 2;
        }
        ctx.drawImage(video, sx, sy, sw, sh, 0, 0, targetW, targetH);

        canvas.toBlob(
          (blob) => {
            cleanup();
            if (!blob) {
              reject(new Error("Could not generate thumbnail image from video."));
              return;
            }
            const ext = blob.type === "image/webp" ? "webp" : "jpg";
            resolve(new File([blob], `captured-frame.${ext}`, { type: blob.type || "image/jpeg" }));
          },
          "image/jpeg",
          0.9,
        );
      } catch {
        cleanup();
        reject(new Error("Could not extract thumbnail frame from video."));
      }
    };
  });
}

function formatUpdatedTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function StorySlotCard({
  story,
  token,
  runtime,
  onSaved,
  onPreview,
  onAuthExpired,
}: StorySlotCardProps) {
  const [episodeLabel, setEpisodeLabel] = useState(story.episodeLabel);
  const [episodeTitle, setEpisodeTitle] = useState(story.episodeTitle);
  const [clientName, setClientName] = useState(story.clientName);
  const [businessName, setBusinessName] = useState(story.businessName);
  const [designation, setDesignation] = useState(story.designation);
  const [accessibleDescription, setAccessibleDescription] = useState(story.accessibleDescription);
  const [isPublished, setIsPublished] = useState(story.isPublished);

  const [videoStoragePath, setVideoStoragePath] = useState<string | null>(story.videoStoragePath);
  const [videoPublicUrl, setVideoPublicUrl] = useState<string | null>(story.videoPublicUrl);
  const [thumbnailStoragePath, setThumbnailStoragePath] = useState<string | null>(
    story.thumbnailStoragePath,
  );
  const [thumbnailPublicUrl, setThumbnailPublicUrl] = useState<string | null>(
    story.thumbnailPublicUrl,
  );

  const [videoUploading, setVideoUploading] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoStatus, setVideoStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const [thumbUploading, setThumbUploading] = useState(false);
  const [thumbStatus, setThumbStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [saving, setSaving] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const videoInputRef = useRef<HTMLInputElement | null>(null);
  const thumbInputRef = useRef<HTMLInputElement | null>(null);
  const activeVideoXhrRef = useRef<XMLHttpRequest | null>(null);
  const savingLockRef = useRef(false);

  useEffect(() => {
    setEpisodeLabel(story.episodeLabel);
    setEpisodeTitle(story.episodeTitle);
    setClientName(story.clientName);
    setBusinessName(story.businessName);
    setDesignation(story.designation);
    setAccessibleDescription(story.accessibleDescription);
    setIsPublished(story.isPublished);
    setVideoStoragePath(story.videoStoragePath);
    setVideoPublicUrl(story.videoPublicUrl);
    setThumbnailStoragePath(story.thumbnailStoragePath);
    setThumbnailPublicUrl(story.thumbnailPublicUrl);
  }, [story]);

  const hasUnsavedChanges =
    episodeLabel !== story.episodeLabel ||
    episodeTitle !== story.episodeTitle ||
    clientName !== story.clientName ||
    businessName !== story.businessName ||
    designation !== story.designation ||
    accessibleDescription !== story.accessibleDescription ||
    isPublished !== story.isPublished ||
    videoStoragePath !== story.videoStoragePath ||
    videoPublicUrl !== story.videoPublicUrl ||
    thumbnailStoragePath !== story.thumbnailStoragePath ||
    thumbnailPublicUrl !== story.thumbnailPublicUrl;

  const handleVideoFile = async (file: File | undefined) => {
    if (!file || videoUploading) return;
    setVideoStatus(null);
    setSaveFeedback(null);

    const check = validateMediaUploadMeta({
      kind: "video",
      mimeType: file.type,
      sizeBytes: file.size,
      maxVideoMb: runtime.maxVideoMb,
      maxImageMb: runtime.maxImageMb,
    });
    if (!check.ok) {
      setVideoStatus({ type: "error", text: check.error });
      return;
    }

    setVideoUploading(true);
    setVideoProgress(0);
    try {
      const result = await uploadFileWithProgress({
        slot: story.slotPosition,
        kind: "video",
        file,
        token,
        onProgress: setVideoProgress,
        onXhrCreated: (xhr) => {
          activeVideoXhrRef.current = xhr;
        },
      });
      setVideoStoragePath(result.storagePath);
      setVideoPublicUrl(result.publicUrl);
      setVideoStatus({
        type: "success",
        text: `Video uploaded (${(result.sizeBytes / (1024 * 1024)).toFixed(1)} MB). Click "Save & Publish" to make it live.`,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Video upload failed.";
      if (msg === "AUTH_EXPIRED") {
        onAuthExpired();
      } else if (msg === "UPLOAD_CANCELLED") {
        setVideoStatus({
          type: "error",
          text: "Upload cancelled. Your previously published video remains intact.",
        });
      } else {
        setVideoStatus({ type: "error", text: msg });
      }
    } finally {
      activeVideoXhrRef.current = null;
      setVideoUploading(false);
    }
  };

  const handleCancelVideoUpload = () => {
    activeVideoXhrRef.current?.abort();
  };

  const handleThumbnailFile = async (file: File | undefined) => {
    if (!file || thumbUploading) return;
    setThumbStatus(null);
    setSaveFeedback(null);

    const check = validateMediaUploadMeta({
      kind: "thumbnail",
      mimeType: file.type,
      sizeBytes: file.size,
      maxVideoMb: runtime.maxVideoMb,
      maxImageMb: runtime.maxImageMb,
    });
    if (!check.ok) {
      setThumbStatus({ type: "error", text: check.error });
      return;
    }

    setThumbUploading(true);
    try {
      const result = await uploadFileWithProgress({
        slot: story.slotPosition,
        kind: "thumbnail",
        file,
        token,
        onProgress: () => undefined,
        onXhrCreated: () => undefined,
      });
      setThumbnailStoragePath(result.storagePath);
      setThumbnailPublicUrl(result.publicUrl);
      setThumbStatus({
        type: "success",
        text: 'Thumbnail uploaded. Click "Save & Publish" to update the live card.',
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Thumbnail upload failed.";
      if (msg === "AUTH_EXPIRED") {
        onAuthExpired();
      } else {
        setThumbStatus({ type: "error", text: msg });
      }
    } finally {
      setThumbUploading(false);
    }
  };

  const handleCaptureThumbnailFromVideo = async () => {
    if (!videoPublicUrl || thumbUploading) return;
    setThumbStatus(null);
    setThumbUploading(true);
    try {
      const frameFile = await captureFrameFromVideoUrl(videoPublicUrl);
      const result = await uploadFileWithProgress({
        slot: story.slotPosition,
        kind: "thumbnail",
        file: frameFile,
        token,
        onProgress: () => undefined,
        onXhrCreated: () => undefined,
      });
      setThumbnailStoragePath(result.storagePath);
      setThumbnailPublicUrl(result.publicUrl);
      setThumbStatus({
        type: "success",
        text: '9:16 cover frame captured from video. Click "Save & Publish" to apply.',
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not capture frame from video.";
      if (msg === "AUTH_EXPIRED") {
        onAuthExpired();
      } else {
        setThumbStatus({ type: "error", text: msg });
      }
    } finally {
      setThumbUploading(false);
    }
  };

  const handleDropVideo = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void handleVideoFile(file);
  };

  const handleSaveAndPublish = async () => {
    if (savingLockRef.current || videoUploading || thumbUploading) return;
    setSaveFeedback(null);

    if (!episodeLabel.trim() || !episodeTitle.trim() || !clientName.trim()) {
      setSaveFeedback({
        type: "error",
        text: "Episode label, episode title, and client name are required.",
      });
      return;
    }

    savingLockRef.current = true;
    setSaving(true);
    try {
      const response = await fetch(`/api/admin/stories/${story.slotPosition}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          episodeLabel: episodeLabel.trim(),
          episodeTitle: episodeTitle.trim(),
          clientName: clientName.trim(),
          businessName: businessName.trim(),
          designation: designation.trim(),
          accessibleDescription: accessibleDescription.trim(),
          videoStoragePath,
          videoPublicUrl,
          thumbnailStoragePath,
          thumbnailPublicUrl,
          isPublished,
        }),
      });

      if (response.status === 401 || response.status === 403) {
        onAuthExpired();
        return;
      }

      const json = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        story?: ClientStoryRecord;
        error?: string;
      };

      if (!response.ok || !json.ok || !json.story) {
        setSaveFeedback({
          type: "error",
          text: json.error || "Could not save changes. Please try again.",
        });
        return;
      }

      onSaved(json.story);
      setVideoStatus(null);
      setThumbStatus(null);
      setSaveFeedback({
        type: "success",
        text: json.story.isPublished
          ? `Video Story 0${story.slotPosition} saved and published live.`
          : `Video Story 0${story.slotPosition} saved as unpublished draft.`,
      });
    } catch {
      setSaveFeedback({
        type: "error",
        text: "Network error while saving. Previously published content remains intact.",
      });
    } finally {
      savingLockRef.current = false;
      setSaving(false);
    }
  };

  const previewPoster = getStoryThumbnailSrc(story.slotPosition, thumbnailPublicUrl);
  const roleLine = formatStoryRoleLine(designation, businessName);

  return (
    <section
      aria-labelledby={`slot-heading-${story.slotPosition}`}
      className="rounded-3xl border border-border bg-background p-5 shadow-soft md:p-7"
      data-testid={`admin-story-slot-${story.slotPosition}`}
    >
      {/* Card Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
        <div>
          <p className="text-xs font-medium text-primary">Slot 0{story.slotPosition} of 03</p>
          <h2
            id={`slot-heading-${story.slotPosition}`}
            className="mt-1 text-xl font-semibold tracking-[-0.02em] text-foreground md:text-2xl"
          >
            Video Story 0{story.slotPosition}
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <span>Updated {formatUpdatedTime(story.updatedAt)}</span>
          <span aria-hidden="true">·</span>
          <label className="inline-flex cursor-pointer items-center gap-2 font-medium text-foreground">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="h-4 w-4 accent-primary"
            />
            <span>{isPublished ? "Published on website" : "Hidden (Draft)"}</span>
          </label>
        </div>
      </div>

      {/* Main Responsive Grid */}
      <div className="mt-6 grid gap-7 lg:grid-cols-[240px_1fr]">
        {/* Left column: Current 9:16 Thumbnail & Quick Preview */}
        <div className="flex flex-col gap-3">
          <div className="relative mx-auto w-full max-w-[240px] overflow-hidden rounded-[20px] border border-border bg-navy">
            <img
              src={previewPoster}
              alt={`${clientName || `Story ${story.slotPosition}`} thumbnail preview`}
              className="aspect-[9/16] w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/55 via-transparent to-navy/75" />
            <div className="pointer-events-none absolute inset-x-3 top-3.5 text-center text-white">
              <p className="text-xs font-medium tracking-wide">
                {episodeLabel || `EP - ${story.slotPosition}`}
              </p>
              <p className="mt-0.5 text-base font-medium italic leading-tight">
                {episodeTitle || "Episode Title"}
              </p>
            </div>
            <div className="pointer-events-none absolute inset-x-3 bottom-3.5 text-center text-white">
              <p className="text-sm font-medium">{clientName || "Client Name"}</p>
              {roleLine && <p className="text-xs opacity-80">{roleLine}</p>}
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onPreview({
                slotPosition: story.slotPosition,
                episodeLabel,
                episodeTitle,
                clientName,
                businessName,
                designation,
                videoPublicUrl,
                thumbnailPublicUrl,
                accessibleDescription,
              })
            }
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Eye className="h-4 w-4" />
            Preview Card
          </button>

          <p className="text-center text-xs text-muted-foreground">
            {videoPublicUrl ? "Video file attached" : "No video uploaded yet"}
          </p>
        </div>

        {/* Right column: Upload Controls + Editable Fields */}
        <div className="space-y-6">
          {/* Media Uploads Row */}
          <div className="grid gap-4 md:grid-cols-2">
            {/* Video Upload Dropzone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDropVideo}
              className={`rounded-2xl border border-dashed p-4 transition-colors ${
                dragActive
                  ? "border-primary bg-primary/5"
                  : "border-input bg-muted/40 hover:border-primary/60"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Film className="h-4 w-4 text-primary" />
                  <span>Story Video</span>
                </div>
                <span className="text-xs text-muted-foreground">
                  MP4 / WebM · max {runtime.maxVideoMb} MB
                </span>
              </div>

              <input
                ref={videoInputRef}
                type="file"
                accept="video/mp4,video/webm"
                aria-label={`Upload video for Video Story 0${story.slotPosition}`}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  void handleVideoFile(file);
                }}
                className="sr-only"
              />

              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {videoPublicUrl
                  ? "A permanent video is linked to this slot. Drag a new video here or click below to replace it."
                  : "Drag and drop a 9:16 MP4 (H.264/AAC) or WebM video here, or browse from your device."}
              </p>

              {videoUploading ? (
                <div className="mt-3 space-y-2">
                  <div className="flex items-center justify-between text-xs font-medium text-foreground">
                    <span>Uploading video…</span>
                    <span className="tabular-nums">{videoProgress}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full bg-primary transition-all duration-150"
                      style={{ width: `${videoProgress}%` }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleCancelVideoUpload}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-destructive hover:underline"
                  >
                    <X className="h-3.5 w-3.5" />
                    Cancel upload
                  </button>
                </div>
              ) : (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => videoInputRef.current?.click()}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-navy px-3.5 text-xs font-medium text-navy-foreground transition-colors hover:bg-primary"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    {videoPublicUrl ? "Replace Video" : "Upload Video"}
                  </button>
                </div>
              )}

              {videoStatus && (
                <p
                  role={videoStatus.type === "error" ? "alert" : "status"}
                  className={`mt-2.5 flex items-start gap-1.5 text-xs ${
                    videoStatus.type === "error" ? "text-destructive" : "text-emerald-700"
                  }`}
                >
                  {videoStatus.type === "error" ? (
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>{videoStatus.text}</span>
                </p>
              )}
            </div>

            {/* Thumbnail Upload & Video Frame Capture */}
            <div className="rounded-2xl border border-dashed border-input bg-muted/40 p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <ImageIcon className="h-4 w-4 text-primary" />
                  <span>Cover Thumbnail</span>
                </div>
                <span className="text-xs text-muted-foreground">JPG / PNG / WebP · 9:16</span>
              </div>

              <input
                ref={thumbInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                aria-label={`Upload thumbnail for Video Story 0${story.slotPosition}`}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  void handleThumbnailFile(file);
                }}
                className="sr-only"
              />

              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                Upload a sharp 9:16 portrait cover image (max {runtime.maxImageMb} MB) or capture a
                frame directly from the uploaded video.
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={thumbUploading}
                  onClick={() => thumbInputRef.current?.click()}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary disabled:opacity-60"
                >
                  {thumbUploading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Upload className="h-3.5 w-3.5" />
                  )}
                  {thumbnailPublicUrl ? "Replace Thumbnail" : "Upload Thumbnail"}
                </button>
                <button
                  type="button"
                  disabled={!videoPublicUrl || thumbUploading}
                  onClick={() => void handleCaptureThumbnailFromVideo()}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Capture from Video
                </button>
              </div>

              {thumbStatus && (
                <p
                  role={thumbStatus.type === "error" ? "alert" : "status"}
                  className={`mt-2.5 flex items-start gap-1.5 text-xs ${
                    thumbStatus.type === "error" ? "text-destructive" : "text-emerald-700"
                  }`}
                >
                  {thumbStatus.type === "error" ? (
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>{thumbStatus.text}</span>
                </p>
              )}
            </div>
          </div>

          {/* Editable Text Metadata */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`ep-label-${story.slotPosition}`}
                className="block text-xs font-medium text-foreground"
              >
                Episode Label *
              </label>
              <input
                id={`ep-label-${story.slotPosition}`}
                type="text"
                maxLength={32}
                value={episodeLabel}
                onChange={(e) => setEpisodeLabel(e.target.value)}
                placeholder={`EP - ${story.slotPosition}`}
                className="mt-1.5 h-10 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary"
              />
            </div>

            <div>
              <label
                htmlFor={`ep-title-${story.slotPosition}`}
                className="block text-xs font-medium text-foreground"
              >
                Episode Title *
              </label>
              <input
                id={`ep-title-${story.slotPosition}`}
                type="text"
                maxLength={120}
                value={episodeTitle}
                onChange={(e) => setEpisodeTitle(e.target.value)}
                placeholder="Zero to Brand"
                className="mt-1.5 h-10 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary"
              />
            </div>

            <div>
              <label
                htmlFor={`client-name-${story.slotPosition}`}
                className="block text-xs font-medium text-foreground"
              >
                Client Name *
              </label>
              <input
                id={`client-name-${story.slotPosition}`}
                type="text"
                maxLength={100}
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Arjun Mehta"
                className="mt-1.5 h-10 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary"
              />
            </div>

            <div>
              <label
                htmlFor={`business-name-${story.slotPosition}`}
                className="block text-xs font-medium text-foreground"
              >
                Business Name
              </label>
              <input
                id={`business-name-${story.slotPosition}`}
                type="text"
                maxLength={120}
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="D2C brand"
                className="mt-1.5 h-10 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary"
              />
            </div>

            <div>
              <label
                htmlFor={`designation-${story.slotPosition}`}
                className="block text-xs font-medium text-foreground"
              >
                Client Designation / Short Description
              </label>
              <input
                id={`designation-${story.slotPosition}`}
                type="text"
                maxLength={160}
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                placeholder="Founder"
                className="mt-1.5 h-10 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary"
              />
            </div>

            <div>
              <label
                htmlFor={`accessible-desc-${story.slotPosition}`}
                className="block text-xs font-medium text-foreground"
              >
                Accessible Video Description (Optional)
              </label>
              <input
                id={`accessible-desc-${story.slotPosition}`}
                type="text"
                maxLength={400}
                value={accessibleDescription}
                onChange={(e) => setAccessibleDescription(e.target.value)}
                placeholder="Brief summary for screen readers"
                className="mt-1.5 h-10 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary"
              />
            </div>
          </div>

          {/* Save & Publish Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
            <div className="min-w-0 flex-1 text-xs">
              {saveFeedback ? (
                <p
                  role={saveFeedback.type === "error" ? "alert" : "status"}
                  className={`flex items-center gap-1.5 font-medium ${
                    saveFeedback.type === "error" ? "text-destructive" : "text-emerald-700"
                  }`}
                >
                  {saveFeedback.type === "error" ? (
                    <AlertCircle className="h-4 w-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                  )}
                  <span>{saveFeedback.text}</span>
                </p>
              ) : (
                <span className="text-muted-foreground">
                  {hasUnsavedChanges
                    ? "You have unpublished edits for this slot."
                    : "All changes are synced with the live website."}
                </span>
              )}
            </div>

            <button
              type="button"
              disabled={saving || videoUploading || thumbUploading}
              onClick={() => void handleSaveAndPublish()}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-primary transition-all hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving…
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Save &amp; Publish
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
