export type GalleryRowId = 1 | 2 | 3;

export type GalleryDirection = "ltr" | "rtl";

export interface PhotoGalleryItem {
  id: string;
  src: string;
  alt: string;
  altMr?: string;
  objectPosition?: string;
  row: GalleryRowId;
  order: number;
  /** Optional storage key for future permanent uploads (Supabase Storage or /api/media). */
  storagePath?: string | null;
  /** Marks curated temporary imagery until replaced with agency-uploaded photography. */
  isTemporaryAsset?: boolean;
}

export interface GalleryRowConfig {
  rowId: GalleryRowId;
  direction: GalleryDirection;
  /** Fraction of a single tile pitch used to stagger rows horizontally. */
  staggerFraction: number;
}

export const GALLERY_ROW_CONFIGS: readonly GalleryRowConfig[] = [
  { rowId: 1, direction: "ltr", staggerFraction: 0.06 },
  { rowId: 2, direction: "rtl", staggerFraction: 0.5 },
  { rowId: 3, direction: "ltr", staggerFraction: 0.68 },
] as const;

export interface ResponsiveGalleryMetrics {
  tier: "mobile" | "tablet" | "desktop";
  tileSizePx: number;
  gapPx: number;
  radiusPx: number;
  verticalPaddingPx: number;
  edgeFadePercent: number;
  rowSpeedsPxPerSec: readonly [number, number, number];
}

/**
 * Computes fluid responsive layout tokens and speeds matching the gallery
 * specifications across 320px through 2560px+ viewports.
 */
export function getResponsiveGalleryMetrics(viewportWidth: number): ResponsiveGalleryMetrics {
  const safeWidth = Number.isFinite(viewportWidth) && viewportWidth > 0 ? viewportWidth : 1440;

  if (safeWidth < 640) {
    const compact = safeWidth <= 360;
    return {
      tier: "mobile",
      tileSizePx: compact ? 104 : 114,
      gapPx: compact ? 8 : 9,
      radiusPx: compact ? 12 : 14,
      verticalPaddingPx: compact ? 18 : 20,
      edgeFadePercent: compact ? 6 : 7,
      rowSpeedsPxPerSec: [20, 18, 22],
    };
  }

  if (safeWidth < 1024) {
    return {
      tier: "tablet",
      tileSizePx: 158,
      gapPx: 11,
      radiusPx: 16,
      verticalPaddingPx: 24,
      edgeFadePercent: 8.5,
      rowSpeedsPxPerSec: [24, 21, 26],
    };
  }

  const ultrawide = safeWidth >= 1920;
  return {
    tier: "desktop",
    tileSizePx: ultrawide ? 214 : 200,
    gapPx: ultrawide ? 15 : 14,
    radiusPx: ultrawide ? 22 : 20,
    verticalPaddingPx: ultrawide ? 36 : 32,
    edgeFadePercent: ultrawide ? 10.5 : 10,
    rowSpeedsPxPerSec: [28, 24, 30],
  };
}

export interface MarqueeTrackMetrics {
  tilePitchPx: number;
  baseSequenceWidthPx: number;
  repeatsPerGroup: number;
  groupWidthPx: number;
  durationSec: number;
  initialDelaySec: number;
}

/**
 * Calculates exact seamless loop geometry for a single marquee row:
 * - Guarantees one repeated group always exceeds containerWidth + 1 tile pitch
 *   so neither LTR nor RTL tracks ever expose an empty edge.
 * - Uses measuredGroupWidthPx when available so CSS translation distance equals
 *   the exact rendered width of one group including its trailing gap.
 * - Converts row stagger into a negative animation-delay so rows begin
 *   immediately in-flight with zero start delay or empty gap.
 */
export function computeMarqueeTrackMetrics(params: {
  itemCount: number;
  tileSizePx: number;
  gapPx: number;
  containerWidthPx: number;
  speedPxPerSec: number;
  staggerFraction: number;
  measuredGroupWidthPx?: number | null;
}): MarqueeTrackMetrics {
  const safeCount = Math.max(1, Math.floor(params.itemCount));
  const tilePitchPx = Math.max(1, params.tileSizePx + params.gapPx);
  const baseSequenceWidthPx = safeCount * tilePitchPx;
  const safeContainerWidth = Math.max(tilePitchPx, params.containerWidthPx);

  // Add one extra tilePitchPx safety margin so staggered offsets never uncover edges.
  const minGroupWidthPx = safeContainerWidth + tilePitchPx;
  const repeatsPerGroup = Math.max(1, Math.ceil(minGroupWidthPx / baseSequenceWidthPx));
  const computedGroupWidthPx = baseSequenceWidthPx * repeatsPerGroup;

  const groupWidthPx =
    typeof params.measuredGroupWidthPx === "number" &&
    Number.isFinite(params.measuredGroupWidthPx) &&
    params.measuredGroupWidthPx > 0
      ? params.measuredGroupWidthPx
      : computedGroupWidthPx;

  const safeSpeed = Math.max(1, params.speedPxPerSec);
  const durationSec = groupWidthPx / safeSpeed;

  const normalizedStagger = ((params.staggerFraction % 1) + 1) % 1;
  const staggerOffsetPx = normalizedStagger * tilePitchPx;
  const initialDelaySec = staggerOffsetPx === 0 ? 0 : -(staggerOffsetPx / safeSpeed);

  return {
    tilePitchPx,
    baseSequenceWidthPx,
    repeatsPerGroup,
    groupWidthPx,
    durationSec,
    initialDelaySec,
  };
}

export interface GalleryPlaybackInputs {
  userPaused: boolean;
  isInViewport: boolean;
  isDocumentHidden: boolean;
  isReady: boolean;
}

/**
 * Resolves whether CSS row animations should actively run.
 * Manual pause always takes priority over automatic visibility resume.
 */
export function resolveGalleryPlaybackState(inputs: GalleryPlaybackInputs): boolean {
  if (inputs.userPaused) return false;
  if (!inputs.isReady) return false;
  if (!inputs.isInViewport) return false;
  if (inputs.isDocumentHidden) return false;
  return true;
}

/**
 * Filters and orders gallery photographs for a specific row (1, 2, or 3).
 */
export function getOrderedRowPhotos(
  items: readonly PhotoGalleryItem[],
  rowId: GalleryRowId,
): PhotoGalleryItem[] {
  return items
    .filter((item) => item.row === rowId && Boolean(item.src))
    .slice()
    .sort((a, b) => a.order - b.order);
}
