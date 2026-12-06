import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AlertCircle, ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import {
  createInitialSeedStories,
  formatStoryRoleLine,
  type ClientStoryRecord,
} from "@/lib/client-stories";
import { getStoryThumbnailSrc } from "@/lib/story-thumbnails";
import { useT } from "@/lib/i18n";

const AUTOPLAY_MS = 4000;

async function fetchPublishedClientStories(): Promise<ClientStoryRecord[]> {
  const response = await fetch("/api/client-stories", {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch stories (${response.status})`);
  }
  const json = (await response.json()) as { ok?: boolean; stories?: ClientStoryRecord[] };
  if (!json.ok || !Array.isArray(json.stories)) {
    throw new Error("Invalid client stories response");
  }
  return json.stories.slice(0, 3);
}

export interface StoriesProps {
  initialStories?: ClientStoryRecord[];
}

export function Stories({ initialStories }: StoriesProps = {}) {
  const t = useT();
  const fallbackStoriesRef = useRef<ClientStoryRecord[]>(
    initialStories ?? createInitialSeedStories(),
  );

  const { data } = useQuery({
    queryKey: ["client-stories"],
    queryFn: fetchPublishedClientStories,
    initialData: initialStories,
    staleTime: 30_000,
    retry: 1,
    enabled: !initialStories,
  });

  const stories =
    data && data.length > 0 ? data.slice(0, 3) : fallbackStoriesRef.current.slice(0, 3);
  const n = stories.length;

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [playingStoryId, setPlayingStoryId] = useState<string | null>(null);
  const [playbackError, setPlaybackError] = useState<string | null>(null);
  const [missingVideoNoticeId, setMissingVideoNoticeId] = useState<string | null>(null);
  const touch = useRef<number | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const safeActive = n > 0 ? active % n : 0;

  const stopPlayback = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setPlayingStoryId(null);
    setPlaybackError(null);
    setMissingVideoNoticeId(null);
  };

  const selectIndex = (nextIndex: number) => {
    stopPlayback();
    if (n <= 0) return;
    setActive(((nextIndex % n) + n) % n);
  };

  const go = (delta: number) => {
    stopPlayback();
    if (n <= 0) return;
    setActive((a) => (a + delta + n) % n);
  };

  const at = (offset: number) => stories[(safeActive + offset + n) % n] ?? stories[0];

  const isVideoEngaged = playingStoryId !== null || missingVideoNoticeId !== null;

  useEffect(() => {
    if (paused || isVideoEngaged || n <= 1) return;
    const id = setInterval(() => setActive((a) => (a + 1) % n), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, isVideoEngaged, n]);

  const visibleOffsets = n >= 3 ? [-1, 0, 1] : n === 2 ? [0, 1] : [0];

  const handlePlayStory = (story: ClientStoryRecord) => {
    setPlaybackError(null);
    setMissingVideoNoticeId(null);
    if (!story.videoPublicUrl) {
      setMissingVideoNoticeId(story.id);
      return;
    }
    setPlayingStoryId(story.id);
  };

  return (
    <section id="stories" className="overflow-hidden bg-muted py-12 sm:py-16 md:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-5 md:px-8">
        <div className="flex items-end justify-between gap-4 sm:gap-6">
          <div className="min-w-0">
            <div className="flex items-center gap-3 text-primary sm:gap-4">
              <span className="eyebrow">{t("Client Stories", "ग्राहकांच्या कथा")}</span>
              <span className="h-px w-8 bg-primary/40 sm:w-12" />
            </div>
            <h2 className="mt-3 max-w-md text-[1.75rem] font-medium leading-[1.15] tracking-[-0.02em] sm:mt-4 sm:text-3xl md:text-4xl">
              {t("Real people. Real growth.", "खरी माणसे. खरी प्रगती.")}
            </h2>
          </div>
          <div className="flex shrink-0 gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t("Previous story", "मागील कथा")}
              className="grid h-11 w-11 place-items-center rounded-full border border-border bg-background transition-colors hover:border-primary hover:text-primary md:h-12 md:w-12"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t("Next story", "पुढील कथा")}
              className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground transition-shadow hover:shadow-primary md:h-12 md:w-12"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          className="mt-8 flex items-center justify-center gap-4 sm:mt-10 md:mt-12 md:gap-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => {
            setPaused(true);
            touch.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touch.current !== null && !isVideoEngaged) {
              const dx = (e.changedTouches[0]?.clientX ?? touch.current) - touch.current;
              if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
              touch.current = null;
            }
            setPaused(false);
          }}
        >
          {visibleOffsets.map((offset) => {
            const story = at(offset);
            if (!story) return null;
            const center = offset === 0;
            const posterSrc = getStoryThumbnailSrc(story.slotPosition, story.thumbnailPublicUrl);
            const roleLine = formatStoryRoleLine(story.designation, story.businessName);
            const isPlayingThis =
              center && playingStoryId === story.id && Boolean(story.videoPublicUrl);
            const isNoticeThis = center && missingVideoNoticeId === story.id;
            const localizedEpisode = t(
              story.episodeLabel,
              story.episodeLabel.replace(/^EP\b/i, "भाग"),
            );

            return (
              <article
                key={`${story.id}-${offset}`}
                onClick={() => !center && go(offset)}
                className={`animate-rise relative shrink-0 overflow-hidden rounded-[24px] transition-all duration-500 ${
                  center
                    ? "w-full max-w-[300px] shadow-lift sm:max-w-[340px]"
                    : `w-[240px] cursor-pointer opacity-75 blur-[1px] hover:opacity-100 ${offset === -1 ? "hidden lg:block" : "hidden md:block"}`
                }`}
              >
                {isPlayingThis && story.videoPublicUrl ? (
                  <div className="relative aspect-[9/16] w-full bg-navy">
                    <video
                      ref={videoRef}
                      src={story.videoPublicUrl}
                      poster={posterSrc}
                      controls
                      autoPlay
                      playsInline
                      preload="metadata"
                      aria-label={
                        story.accessibleDescription || `${story.episodeTitle} — ${story.clientName}`
                      }
                      onEnded={stopPlayback}
                      onError={() =>
                        setPlaybackError(
                          t(
                            "This video could not be played right now. Please try again.",
                            "हा व्हिडिओ सध्या प्ले होऊ शकला नाही. कृपया पुन्हा प्रयत्न करा.",
                          ),
                        )
                      }
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={stopPlayback}
                      aria-label={t("Close video player", "व्हिडिओ प्लेयर बंद करा")}
                      className="absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center rounded-full bg-navy/80 text-white backdrop-blur-sm transition-colors hover:bg-navy"
                    >
                      <X className="h-4 w-4" />
                    </button>
                    {playbackError && (
                      <div
                        role="alert"
                        className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-navy/90 p-6 text-center text-white"
                      >
                        <AlertCircle className="h-8 w-8 text-accent" />
                        <p className="text-sm leading-relaxed">{playbackError}</p>
                        <button
                          type="button"
                          onClick={stopPlayback}
                          className="rounded-full bg-primary px-4 py-2 text-xs font-medium text-white"
                        >
                          {t("Back to story", "कथेकडे परत जा")}
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <img
                      src={posterSrc}
                      alt={
                        story.accessibleDescription || `${story.clientName} — ${story.episodeTitle}`
                      }
                      loading="lazy"
                      width={768}
                      height={1024}
                      className={`aspect-[9/16] w-full object-cover ${center ? "" : "scale-95 rounded-[24px]"}`}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/50 via-transparent to-navy/70" />
                    <div className="pointer-events-none absolute inset-x-4 top-5 text-center text-navy-foreground">
                      <p className="text-sm font-medium tracking-wide md:text-base">
                        {localizedEpisode}
                      </p>
                      <p className="mt-1 text-xl font-medium italic leading-tight tracking-[-0.01em] md:text-2xl">
                        {story.episodeTitle}
                      </p>
                    </div>
                    {center && (
                      <>
                        {isNoticeThis ? (
                          <div
                            role="status"
                            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-navy/85 p-6 text-center text-white backdrop-blur-xs"
                          >
                            <p className="text-sm font-medium leading-relaxed">
                              {t(
                                "This client story video is coming soon.",
                                "या ग्राहकाची व्हिडिओ कथा लवकरच येत आहे.",
                              )}
                            </p>
                            <button
                              type="button"
                              onClick={stopPlayback}
                              className="rounded-full bg-white/15 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/25"
                            >
                              {t("Close", "बंद करा")}
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handlePlayStory(story)}
                            aria-label={t(
                              `Play ${story.episodeTitle} by ${story.clientName}`,
                              `${story.clientName} यांचा ${story.episodeTitle} व्हिडिओ पाहा`,
                            )}
                            className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-background shadow-soft transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                          >
                            <Play className="ml-0.5 h-5 w-5 fill-primary text-primary" />
                          </button>
                        )}
                        <div className="pointer-events-none absolute inset-x-6 bottom-6 text-center text-navy-foreground">
                          <p className="text-lg font-medium">{story.clientName}</p>
                          {roleLine && <p className="text-sm opacity-80">{roleLine}</p>}
                        </div>
                      </>
                    )}
                  </>
                )}
              </article>
            );
          })}
        </div>

        <div
          className="mt-6 flex justify-center gap-1 sm:mt-8 md:mt-10"
          role="tablist"
          aria-label={t("Story slides", "कथा स्लाइड्स")}
        >
          {stories.map((story, i) => (
            <button
              key={story.id}
              type="button"
              role="tab"
              aria-selected={i === safeActive}
              onClick={() => selectIndex(i)}
              aria-label={t(`Go to story ${i + 1}`, `कथा ${i + 1} पाहा`)}
              className="inline-flex min-h-[36px] min-w-[28px] items-center justify-center px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 rounded-full"
            >
              <span
                aria-hidden="true"
                className={`block h-2 rounded-full transition-all duration-300 ${i === safeActive ? "w-8 bg-primary" : "w-2 bg-input"}`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
