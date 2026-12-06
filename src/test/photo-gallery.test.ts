import test from "node:test";
import assert from "node:assert/strict";
import {
  GALLERY_ROW_CONFIGS,
  computeMarqueeTrackMetrics,
  getOrderedRowPhotos,
  getResponsiveGalleryMetrics,
  resolveGalleryPlaybackState,
  type PhotoGalleryItem,
} from "../lib/photo-gallery-math";

test("row configuration enforces exact 3 rows with alternating directions and middle stagger", () => {
  assert.equal(GALLERY_ROW_CONFIGS.length, 3);
  assert.deepEqual(
    GALLERY_ROW_CONFIGS.map((r) => [r.rowId, r.direction]),
    [
      [1, "ltr"],
      [2, "rtl"],
      [3, "ltr"],
    ],
  );
  assert.equal(GALLERY_ROW_CONFIGS[1]?.staggerFraction, 0.5);
});

test("responsive metrics satisfy mobile, tablet, and desktop dimension and speed specifications", () => {
  const mobile320 = getResponsiveGalleryMetrics(320);
  assert.equal(mobile320.tier, "mobile");
  assert.ok(mobile320.tileSizePx >= 100 && mobile320.tileSizePx <= 125);
  assert.ok(mobile320.gapPx >= 8 && mobile320.gapPx <= 10);
  assert.ok(mobile320.radiusPx >= 12 && mobile320.radiusPx <= 15);
  assert.ok(mobile320.verticalPaddingPx >= 16 && mobile320.verticalPaddingPx <= 24);
  assert.ok(mobile320.edgeFadePercent >= 5 && mobile320.edgeFadePercent <= 8);
  assert.deepEqual(mobile320.rowSpeedsPxPerSec, [20, 18, 22]);

  const tablet768 = getResponsiveGalleryMetrics(768);
  assert.equal(tablet768.tier, "tablet");
  assert.ok(tablet768.tileSizePx >= 140 && tablet768.tileSizePx <= 175);
  assert.ok(tablet768.gapPx >= 10 && tablet768.gapPx <= 12);
  assert.ok(tablet768.radiusPx >= 14 && tablet768.radiusPx <= 18);
  assert.ok(tablet768.verticalPaddingPx >= 20 && tablet768.verticalPaddingPx <= 28);

  const desktop1440 = getResponsiveGalleryMetrics(1440);
  assert.equal(desktop1440.tier, "desktop");
  assert.ok(desktop1440.tileSizePx >= 180 && desktop1440.tileSizePx <= 220);
  assert.ok(desktop1440.gapPx >= 12 && desktop1440.gapPx <= 16);
  assert.ok(desktop1440.radiusPx >= 18 && desktop1440.radiusPx <= 24);
  assert.ok(desktop1440.verticalPaddingPx >= 24 && desktop1440.verticalPaddingPx <= 40);
  assert.ok(desktop1440.edgeFadePercent >= 8 && desktop1440.edgeFadePercent <= 12);
  assert.deepEqual(desktop1440.rowSpeedsPxPerSec, [28, 24, 30]);

  const ultrawide2560 = getResponsiveGalleryMetrics(2560);
  assert.equal(ultrawide2560.tier, "desktop");
  assert.ok(ultrawide2560.tileSizePx >= 180 && ultrawide2560.tileSizePx <= 220);
  assert.deepEqual(ultrawide2560.rowSpeedsPxPerSec, [28, 24, 30]);
});

test("marquee track geometry always covers viewport width across 320px to 2560px and uses Duration = D / speed", () => {
  for (const width of [320, 390, 768, 1024, 1440, 1920, 2560]) {
    const responsive = getResponsiveGalleryMetrics(width);
    for (const [idx, rowConfig] of GALLERY_ROW_CONFIGS.entries()) {
      const speed = responsive.rowSpeedsPxPerSec[idx] ?? 24;
      const track = computeMarqueeTrackMetrics({
        itemCount: 4,
        tileSizePx: responsive.tileSizePx,
        gapPx: responsive.gapPx,
        containerWidthPx: width,
        speedPxPerSec: speed,
        staggerFraction: rowConfig.staggerFraction,
      });

      assert.ok(
        track.groupWidthPx >= width + track.tilePitchPx,
        `width=${width} row=${rowConfig.rowId} groupWidth=${track.groupWidthPx} must cover viewport + 1 tile pitch`,
      );
      assert.ok(Math.abs(track.durationSec - track.groupWidthPx / speed) < 1e-9);
      assert.ok(
        track.initialDelaySec <= 0,
        "stagger delay must be non-positive to avoid blank gap",
      );
    }
  }
});

test("measured DOM group width overrides analytical estimate cleanly for subpixel accuracy", () => {
  const track = computeMarqueeTrackMetrics({
    itemCount: 4,
    tileSizePx: 200,
    gapPx: 14,
    containerWidthPx: 1440,
    speedPxPerSec: 28,
    staggerFraction: 0.5,
    measuredGroupWidthPx: 1712.5,
  });

  assert.equal(track.groupWidthPx, 1712.5);
  assert.ok(Math.abs(track.durationSec - 1712.5 / 28) < 1e-9);
});

test("playback state respects manual pause priority, viewport visibility, tab visibility, and readiness", () => {
  assert.equal(
    resolveGalleryPlaybackState({
      userPaused: false,
      isInViewport: true,
      isDocumentHidden: false,
      isReady: true,
    }),
    true,
  );

  // Manual pause always wins even when visible and active
  assert.equal(
    resolveGalleryPlaybackState({
      userPaused: true,
      isInViewport: true,
      isDocumentHidden: false,
      isReady: true,
    }),
    false,
  );

  // Suspends when scrolled out of viewport
  assert.equal(
    resolveGalleryPlaybackState({
      userPaused: false,
      isInViewport: false,
      isDocumentHidden: false,
      isReady: true,
    }),
    false,
  );

  // Suspends when browser tab is hidden
  assert.equal(
    resolveGalleryPlaybackState({
      userPaused: false,
      isInViewport: true,
      isDocumentHidden: true,
      isReady: true,
    }),
    false,
  );

  // Waits until initial images are ready
  assert.equal(
    resolveGalleryPlaybackState({
      userPaused: false,
      isInViewport: true,
      isDocumentHidden: false,
      isReady: false,
    }),
    false,
  );
});

test("getOrderedRowPhotos filters by row and sorts deterministically by display order", () => {
  const items: PhotoGalleryItem[] = [
    { id: "b", src: "/b.webp", alt: "B", row: 2, order: 2 },
    { id: "a", src: "/a.webp", alt: "A", row: 2, order: 1 },
    { id: "c", src: "/c.webp", alt: "C", row: 1, order: 1 },
    { id: "empty", src: "", alt: "Empty", row: 2, order: 0 },
  ];
  const row2 = getOrderedRowPhotos(items, 2);
  assert.deepEqual(
    row2.map((item) => item.id),
    ["a", "b"],
  );
});
