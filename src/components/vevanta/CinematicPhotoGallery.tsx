import { memo, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Pause, Play } from "lucide-react";
import { PHOTO_GALLERY_ITEMS, PHOTO_GALLERY_ROWS } from "@/lib/photo-gallery";
import {
  GALLERY_ROW_CONFIGS,
  computeMarqueeTrackMetrics,
  getResponsiveGalleryMetrics,
  resolveGalleryPlaybackState,
  type GalleryRowConfig,
  type PhotoGalleryItem,
} from "@/lib/photo-gallery-math";
import { useT } from "@/lib/i18n";

interface GalleryPhotoTileProps {
  item: PhotoGalleryItem;
  altText: string;
  decorative: boolean;
  tileSizePx: number;
  radiusPx: number;
  eagerLoad: boolean;
}

const GalleryPhotoTile = memo(function GalleryPhotoTile({
  item,
  altText,
  decorative,
  tileSizePx,
  radiusPx,
  eagerLoad,
}: GalleryPhotoTileProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className="relative shrink-0 overflow-hidden bg-secondary select-none ring-1 ring-inset ring-foreground/[0.06]"
      style={{
        width: `${tileSizePx}px`,
        height: `${tileSizePx}px`,
        borderRadius: `${radiusPx}px`,
      }}
    >
      {failed ? (
        <div
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-secondary via-muted to-background"
          aria-hidden="true"
        >
          <span className="h-6 w-6 rounded-full border border-border" />
        </div>
      ) : (
        <img
          src={item.src}
          alt={decorative ? "" : altText}
          width={512}
          height={512}
          loading={eagerLoad ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="block h-full w-full object-cover"
          style={{
            objectPosition: item.objectPosition ?? "50% 50%",
          }}
        />
      )}
    </div>
  );
});

interface MarqueeRowProps {
  config: GalleryRowConfig;
  items: readonly PhotoGalleryItem[];
  containerWidthPx: number;
  tileSizePx: number;
  gapPx: number;
  radiusPx: number;
  speedPxPerSec: number;
  isPlaying: boolean;
  eagerLoad: boolean;
  getAltText: (item: PhotoGalleryItem) => string;
}

const MarqueeRow = memo(function MarqueeRow({
  config,
  items,
  containerWidthPx,
  tileSizePx,
  gapPx,
  radiusPx,
  speedPxPerSec,
  isPlaying,
  eagerLoad,
  getAltText,
}: MarqueeRowProps) {
  const primaryGroupRef = useRef<HTMLDivElement>(null);
  const [measuredWidthPx, setMeasuredWidthPx] = useState<number | null>(null);

  const preliminaryMetrics = useMemo(
    () =>
      computeMarqueeTrackMetrics({
        itemCount: items.length,
        tileSizePx,
        gapPx,
        containerWidthPx,
        speedPxPerSec,
        staggerFraction: config.staggerFraction,
      }),
    [items.length, tileSizePx, gapPx, containerWidthPx, speedPxPerSec, config.staggerFraction],
  );

  // Measure the exact rendered width of one complete repeated group (including trailing gap).
  useEffect(() => {
    const groupEl = primaryGroupRef.current;
    if (!groupEl) return;

    const syncMeasurement = () => {
      const rectWidth = Math.round(groupEl.getBoundingClientRect().width * 100) / 100;
      if (rectWidth > 0) {
        setMeasuredWidthPx((prev) =>
          prev !== null && Math.abs(prev - rectWidth) < 0.5 ? prev : rectWidth,
        );
      }
    };

    syncMeasurement();

    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(syncMeasurement);
    observer.observe(groupEl);
    return () => observer.disconnect();
  }, [preliminaryMetrics.repeatsPerGroup, tileSizePx, gapPx, items.length]);

  const metrics = useMemo(
    () =>
      computeMarqueeTrackMetrics({
        itemCount: items.length,
        tileSizePx,
        gapPx,
        containerWidthPx,
        speedPxPerSec,
        staggerFraction: config.staggerFraction,
        measuredGroupWidthPx: measuredWidthPx,
      }),
    [
      items.length,
      tileSizePx,
      gapPx,
      containerWidthPx,
      speedPxPerSec,
      config.staggerFraction,
      measuredWidthPx,
    ],
  );

  const repeatIndices = useMemo(
    () => Array.from({ length: metrics.repeatsPerGroup }, (_, i) => i),
    [metrics.repeatsPerGroup],
  );

  const animationName = config.direction === "ltr" ? "gallery-marquee-ltr" : "gallery-marquee-rtl";

  const trackStyle = {
    "--gallery-loop-distance": `${metrics.groupWidthPx}px`,
    animationName,
    animationDuration: `${metrics.durationSec.toFixed(3)}s`,
    animationDelay: `${metrics.initialDelaySec.toFixed(3)}s`,
    animationPlayState: isPlaying ? "running" : "paused",
  } as CSSProperties;

  const groupStyle: CSSProperties = {
    gap: `${gapPx}px`,
    paddingRight: `${gapPx}px`,
  };

  return (
    <div
      className="relative w-full overflow-hidden"
      data-testid={`gallery-row-${config.rowId}`}
      data-direction={config.direction}
    >
      <div
        className="gallery-marquee-track"
        data-testid={`gallery-track-${config.rowId}`}
        data-playing={isPlaying ? "true" : "false"}
        style={trackStyle}
      >
        {/* Group A: primary measured sequence (first cycle accessible; extra fill repeats decorative) */}
        <div ref={primaryGroupRef} className="flex shrink-0 items-center" style={groupStyle}>
          {repeatIndices.map((repeatIdx) =>
            repeatIdx === 0 ? (
              <ul
                key={`g0-r${repeatIdx}`}
                className="flex shrink-0 list-none items-center p-0 m-0"
                style={{ gap: `${gapPx}px` }}
              >
                {items.map((item) => (
                  <li key={`${item.id}-a0`} className="shrink-0">
                    <GalleryPhotoTile
                      item={item}
                      altText={getAltText(item)}
                      decorative={false}
                      tileSizePx={tileSizePx}
                      radiusPx={radiusPx}
                      eagerLoad={eagerLoad}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <div
                key={`g0-r${repeatIdx}`}
                aria-hidden="true"
                className="flex shrink-0 items-center"
                style={{ gap: `${gapPx}px` }}
              >
                {items.map((item) => (
                  <GalleryPhotoTile
                    key={`${item.id}-a${repeatIdx}`}
                    item={item}
                    altText=""
                    decorative
                    tileSizePx={tileSizePx}
                    radiusPx={radiusPx}
                    eagerLoad={eagerLoad}
                  />
                ))}
              </div>
            ),
          )}
        </div>

        {/* Group B: identical seamless-loop clone hidden from assistive tech */}
        <div aria-hidden="true" className="flex shrink-0 items-center" style={groupStyle}>
          {repeatIndices.map((repeatIdx) => (
            <div
              key={`g1-r${repeatIdx}`}
              className="flex shrink-0 items-center"
              style={{ gap: `${gapPx}px` }}
            >
              {items.map((item) => (
                <GalleryPhotoTile
                  key={`${item.id}-b${repeatIdx}`}
                  item={item}
                  altText=""
                  decorative
                  tileSizePx={tileSizePx}
                  radiusPx={radiusPx}
                  eagerLoad={eagerLoad}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

export function CinematicPhotoGallery() {
  const t = useT();
  const sectionRef = useRef<HTMLElement>(null);

  const [containerWidthPx, setContainerWidthPx] = useState<number>(1440);
  const [isInViewport, setIsInViewport] = useState<boolean>(false);
  const [hasApproachedViewport, setHasApproachedViewport] = useState<boolean>(false);
  const [isDocumentHidden, setIsDocumentHidden] = useState<boolean>(false);
  const [userPaused, setUserPaused] = useState<boolean>(false);
  const [isReady, setIsReady] = useState<boolean>(false);

  // Respect prefers-reduced-motion by pausing automatic motion by default.
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setUserPaused(true);
    }

    const handlePreferenceChange = (event: MediaQueryListEvent) => {
      setUserPaused(event.matches);
    };

    mediaQuery.addEventListener("change", handlePreferenceChange);
    return () => mediaQuery.removeEventListener("change", handlePreferenceChange);
  }, []);

  // Measure gallery viewport width only (ignores vertical viewport bar changes during mobile scroll).
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const updateWidth = () => {
      const nextWidth = Math.round(el.clientWidth || window.innerWidth || 1440);
      setContainerWidthPx((prev) => (Math.abs(prev - nextWidth) < 2 ? prev : nextWidth));
    };

    updateWidth();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateWidth, { passive: true });
      return () => window.removeEventListener("resize", updateWidth);
    }

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextWidth = Math.round(entry.contentRect.width);
      if (nextWidth > 0) {
        setContainerWidthPx((prev) => (Math.abs(prev - nextWidth) < 2 ? prev : nextWidth));
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Lazy-load image decode only once the gallery approaches the viewport so the
  // primary hero image keeps full network priority on initial load.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setHasApproachedViewport(true);
      setIsInViewport(true);
      return;
    }

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasApproachedViewport(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsInViewport(entry.isIntersecting);
      },
      { rootMargin: "80px 0px" },
    );

    preloadObserver.observe(el);
    visibilityObserver.observe(el);
    return () => {
      preloadObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  // Suspend animation when the browser tab is hidden.
  useEffect(() => {
    if (typeof document === "undefined") return;
    const handleVisibility = () => {
      setIsDocumentHidden(document.visibilityState === "hidden");
    };
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  // Prepare the unique photographs before revealing live motion once approaching
  // viewport, with a short timeout so a failed image never blocks playback.
  useEffect(() => {
    if (typeof window === "undefined" || !hasApproachedViewport) return;
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      setIsReady(true);
    };

    const timeoutId = window.setTimeout(finish, 450);

    const uniqueSources = Array.from(new Set(PHOTO_GALLERY_ITEMS.map((item) => item.src)));
    const preloaders = uniqueSources.map(
      (src) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.decoding = "async";
          img.onload = () => {
            if (typeof img.decode === "function") {
              img
                .decode()
                .catch(() => undefined)
                .finally(resolve);
            } else {
              resolve();
            }
          };
          img.onerror = () => resolve();
          img.src = src;
        }),
    );

    Promise.all(preloaders).then(finish);

    return () => {
      settled = true;
      window.clearTimeout(timeoutId);
    };
  }, [hasApproachedViewport]);

  const responsive = useMemo(
    () => getResponsiveGalleryMetrics(containerWidthPx),
    [containerWidthPx],
  );

  const isPlaying = resolveGalleryPlaybackState({
    userPaused,
    isInViewport,
    isDocumentHidden,
    isReady,
  });

  const getAltText = useMemo(
    () => (item: PhotoGalleryItem) => t(item.alt, item.altMr ?? item.alt),
    [t],
  );

  const pauseLabel = userPaused
    ? t("Resume gallery motion", "गॅलरी अॅनिमेशन पुन्हा सुरू करा")
    : t("Pause gallery motion", "गॅलरी अॅनिमेशन थांबवा");

  const pauseButtonText = userPaused ? t("Resume", "सुरू करा") : t("Pause", "थांबवा");

  const edgeMaskGradient = `linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.45) ${(responsive.edgeFadePercent * 0.45).toFixed(2)}%, black ${responsive.edgeFadePercent}%, black ${(100 - responsive.edgeFadePercent).toFixed(2)}%, rgba(0, 0, 0, 0.45) ${(100 - responsive.edgeFadePercent * 0.45).toFixed(2)}%, transparent 100%)`;

  return (
    <section
      id="photo-gallery"
      ref={sectionRef}
      role="region"
      aria-label={t("Creative photography showcase", "सर्जनशील फोटोग्राफी गॅलरी")}
      data-testid="cinematic-photo-gallery"
      data-gallery-playing={isPlaying ? "true" : "false"}
      data-gallery-paused-by-user={userPaused ? "true" : "false"}
      className="relative w-full overflow-x-clip bg-muted"
      style={{
        backgroundImage:
          "linear-gradient(to bottom, var(--muted) 0%, var(--muted) 58%, color-mix(in oklch, var(--secondary) 45%, var(--background)) 100%)",
        paddingTop: `${responsive.verticalPaddingPx}px`,
        paddingBottom: `${responsive.verticalPaddingPx}px`,
      }}
    >
      {/* Three independent horizontal rows with seamless background-matched CSS edge masking */}
      <div
        className={`flex flex-col transition-opacity duration-500 ${
          isReady ? "opacity-100" : "opacity-90"
        }`}
        style={{
          gap: `${responsive.gapPx}px`,
          maskImage: edgeMaskGradient,
          WebkitMaskImage: edgeMaskGradient,
        }}
      >
        {GALLERY_ROW_CONFIGS.map((config, index) => (
          <MarqueeRow
            key={config.rowId}
            config={config}
            items={PHOTO_GALLERY_ROWS[config.rowId]}
            containerWidthPx={containerWidthPx}
            tileSizePx={responsive.tileSizePx}
            gapPx={responsive.gapPx}
            radiusPx={responsive.radiusPx}
            speedPxPerSec={responsive.rowSpeedsPxPerSec[index] ?? 24}
            isPlaying={isPlaying}
            eagerLoad={hasApproachedViewport}
            getAltText={getAltText}
          />
        ))}
      </div>

      {/* Discreet brand-consistent Pause / Resume control positioned below the photography rows */}
      <div className="mx-auto mt-5 flex max-w-[1240px] justify-center px-5 md:mt-6 md:px-8">
        <button
          type="button"
          onClick={() => setUserPaused((prev) => !prev)}
          aria-pressed={userPaused}
          aria-label={pauseLabel}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-xs font-medium tracking-wide text-foreground shadow-[0_1px_2px_rgba(15,23,42,0.05)] transition-all duration-200 hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-muted whitespace-nowrap shrink-0"
        >
          {userPaused ? (
            <Play className="h-3.5 w-3.5 fill-current text-primary" aria-hidden="true" />
          ) : (
            <Pause className="h-3.5 w-3.5 fill-current text-primary" aria-hidden="true" />
          )}
          <span>{pauseButtonText}</span>
        </button>
      </div>
    </section>
  );
}
