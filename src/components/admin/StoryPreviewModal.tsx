import { useState } from "react";
import { Play, X } from "lucide-react";
import { formatStoryRoleLine, type StorySlotPosition } from "@/lib/client-stories";
import { getStoryThumbnailSrc } from "@/lib/story-thumbnails";

export interface StoryPreviewDraft {
  slotPosition: StorySlotPosition;
  episodeLabel: string;
  episodeTitle: string;
  clientName: string;
  businessName: string;
  designation: string;
  videoPublicUrl: string | null;
  thumbnailPublicUrl: string | null;
  accessibleDescription: string;
}

interface StoryPreviewModalProps {
  draft: StoryPreviewDraft | null;
  onClose: () => void;
}

export function StoryPreviewModal({ draft, onClose }: StoryPreviewModalProps) {
  const [playing, setPlaying] = useState(false);

  if (!draft) return null;

  const posterSrc = getStoryThumbnailSrc(draft.slotPosition, draft.thumbnailPublicUrl);
  const roleLine = formatStoryRoleLine(draft.designation, draft.businessName);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/70 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setPlaying(false);
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-[400px] rounded-3xl bg-background p-5 shadow-lift">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground">
              Public Carousel Card Preview
            </p>
            <h3 id="story-preview-title" className="text-base font-semibold text-foreground">
              Video Story 0{draft.slotPosition}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              onClose();
            }}
            aria-label="Close preview"
            className="grid h-9 w-9 place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative mx-auto w-full max-w-[320px] overflow-hidden rounded-[24px] shadow-lift">
          {playing && draft.videoPublicUrl ? (
            <div className="relative aspect-[9/16] w-full bg-navy">
              <video
                src={draft.videoPublicUrl}
                poster={posterSrc}
                controls
                autoPlay
                playsInline
                preload="metadata"
                aria-label={draft.accessibleDescription || draft.episodeTitle}
                onEnded={() => setPlaying(false)}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setPlaying(false)}
                aria-label="Stop video preview"
                className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-navy/80 text-white hover:bg-navy"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <>
              <img
                src={posterSrc}
                alt={draft.accessibleDescription || draft.clientName}
                className="aspect-[9/16] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/50 via-transparent to-navy/70" />
              <div className="pointer-events-none absolute inset-x-4 top-5 text-center text-navy-foreground">
                <p className="text-sm font-medium tracking-wide">
                  {draft.episodeLabel || `EP - ${draft.slotPosition}`}
                </p>
                <p className="mt-1 text-xl font-medium italic leading-tight tracking-[-0.01em]">
                  {draft.episodeTitle || "Untitled Story"}
                </p>
              </div>
              <button
                type="button"
                disabled={!draft.videoPublicUrl}
                onClick={() => setPlaying(true)}
                aria-label={
                  draft.videoPublicUrl
                    ? `Play preview for ${draft.episodeTitle}`
                    : "Upload a video to preview playback"
                }
                className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-background shadow-soft transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Play className="ml-0.5 h-5 w-5 fill-primary text-primary" />
              </button>
              <div className="pointer-events-none absolute inset-x-6 bottom-6 text-center text-navy-foreground">
                <p className="text-lg font-medium">{draft.clientName || "Client Name"}</p>
                {roleLine && <p className="text-sm opacity-80">{roleLine}</p>}
              </div>
            </>
          )}
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          {draft.videoPublicUrl
            ? "Click Play on the card to verify video playback before publishing."
            : "No video uploaded yet for this slot. Upload an MP4 or WebM video to test playback."}
        </p>
      </div>
    </div>
  );
}
