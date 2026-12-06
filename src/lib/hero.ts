export interface HeroArtworkConfig {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly altEn: string;
  readonly altMr: string;
}

/**
 * Optimized transparent display copy derived from the original uploaded founder
 * artwork (`satish sir (1).webp` / `satish_sir__1__e72347b1.png`) by trimming
 * excess fully-transparent outer padding while preserving a 24px safe margin
 * around every visible artwork and badge pixel.
 */
export const FOUNDER_HERO_ARTWORK: HeroArtworkConfig = {
  src: "/assets/founder-satish-patil.webp",
  width: 1380,
  height: 1396,
  altEn: "Satish Patil, Founder of Multimedia Marketing",
  altMr: "सतीश पाटील, मल्टिमीडिया मार्केटिंगचे संस्थापक",
};
