import row1Perfume from "@/assets/gallery/row1-perfume.webp";
import row1EditorialPortrait from "@/assets/gallery/row1-editorial-portrait.webp";
import row1CinemaBts from "@/assets/gallery/row1-cinema-bts.webp";
import row1CreativeStudio from "@/assets/gallery/row1-creative-studio.webp";
import row2LuxuryJewellery from "@/assets/gallery/row2-luxury-jewellery.webp";
import row2ArtisanCoffee from "@/assets/gallery/row2-artisan-coffee.webp";
import row2StudioCandid from "@/assets/gallery/row2-studio-candid.webp";
import row2FashionAtelier from "@/assets/gallery/row2-fashion-atelier.webp";
import row3AgencyStrategist from "@/assets/gallery/row3-agency-strategist.webp";
import row3FounderPortrait from "@/assets/gallery/row3-founder-portrait.webp";
import row3CafeFounder from "@/assets/gallery/row3-cafe-founder.webp";
import row3StudioCollab from "@/assets/gallery/row3-studio-collab.webp";
import {
  getOrderedRowPhotos,
  type GalleryRowId,
  type PhotoGalleryItem,
} from "@/lib/photo-gallery-math";

/**
 * Centralized photography data source for the three-row cinematic gallery.
 *
 * Replace, add, remove, or reorder items here without modifying the gallery
 * animation component. Each entry supports an optional `storagePath` and URL
 * `src` so future permanent media uploads (for example via `/api/media/...`
 * or Supabase Storage) plug in directly.
 *
 * Note: Current items are curated temporary visual placeholders and existing
 * project assets — they are not represented as completed client case studies.
 */
export const PHOTO_GALLERY_ITEMS: readonly PhotoGalleryItem[] = [
  // Row 01 — Studio product, editorial portrait & film production (Left to Right)
  {
    id: "gallery-r1-01",
    src: row1Perfume,
    alt: "Studio product photography of an amber glass bottle on wet dark slate",
    altMr: "गडद दगडावर अँबर काचेच्या बाटलीची स्टुडिओ प्रॉडक्ट फोटोग्राफी",
    objectPosition: "50% 50%",
    row: 1,
    order: 1,
    isTemporaryAsset: true,
  },
  {
    id: "gallery-r1-02",
    src: row1EditorialPortrait,
    alt: "Editorial studio fashion portrait with warm rim lighting",
    altMr: "उबदार प्रकाशयोजनेतील संपादकीय स्टुडिओ फॅशन पोर्ट्रेट",
    objectPosition: "50% 20%",
    row: 1,
    order: 2,
    isTemporaryAsset: true,
  },
  {
    id: "gallery-r1-03",
    src: row1CinemaBts,
    alt: "Behind-the-scenes commercial film production crew operating a cinema camera",
    altMr: "व्यावसायिक चित्रपटाच्या सेटवरील पडद्यामागील चित्रीकरण",
    objectPosition: "50% 35%",
    row: 1,
    order: 3,
    isTemporaryAsset: true,
  },
  {
    id: "gallery-r1-04",
    src: row1CreativeStudio,
    alt: "Creative art direction desk with medium-format camera and natural window shadows",
    altMr: "मिडीयम-फॉर्मॅट कॅमेरा असलेले सर्जनशील आर्ट डायरेक्शन स्टुडिओ टेबल",
    objectPosition: "50% 55%",
    row: 1,
    order: 4,
    isTemporaryAsset: true,
  },

  // Row 02 — Luxury macro, hospitality & creative portraits (Right to Left)
  {
    id: "gallery-r2-01",
    src: row2LuxuryJewellery,
    alt: "Commercial macro photography of sculptural gold jewellery on dark stone",
    altMr: "गडद दगडावरील सोन्याच्या दागिन्यांची व्यावसायिक मॅक्रो फोटोग्राफी",
    objectPosition: "50% 50%",
    row: 2,
    order: 1,
    isTemporaryAsset: true,
  },
  {
    id: "gallery-r2-02",
    src: row2ArtisanCoffee,
    alt: "Hospitality shoot of espresso in a matte black ceramic cup with rising steam",
    altMr: "काळ्या सिरॅमिक कपातील वाफाळत्या एस्प्रेसोची हॉस्पिटॅलिटी फोटोग्राफी",
    objectPosition: "50% 55%",
    row: 2,
    order: 2,
    isTemporaryAsset: true,
  },
  {
    id: "gallery-r2-03",
    src: row2StudioCandid,
    alt: "Candid natural-light creative portrait in a modern studio",
    altMr: "आधुनिक स्टुडिओमधील नैसर्गिक प्रकाशातील कॅन्डिड पोर्ट्रेट",
    objectPosition: "50% 22%",
    row: 2,
    order: 3,
    isTemporaryAsset: true,
  },
  {
    id: "gallery-r2-04",
    src: row2FashionAtelier,
    alt: "Lifestyle portrait inside a minimalist fashion atelier",
    altMr: "मिनिमलिस्ट फॅशन स्टुडिओमधील लाइफस्टाइल पोर्ट्रेट",
    objectPosition: "50% 24%",
    row: 2,
    order: 4,
    isTemporaryAsset: true,
  },

  // Row 03 — Agency culture & brand portraits (Left to Right)
  {
    id: "gallery-r3-01",
    src: row3AgencyStrategist,
    alt: "Creative strategist working inside a warm sunlit agency studio",
    altMr: "एजन्सी स्टुडिओमध्ये काम करणारी सर्जनशील रणनीतीकार",
    objectPosition: "42% 28%",
    row: 3,
    order: 1,
    isTemporaryAsset: true,
  },
  {
    id: "gallery-r3-02",
    src: row3FounderPortrait,
    alt: "Minimalist founder portrait in a sunlit studio space",
    altMr: "सूर्यप्रकाशातील स्टुडिओमधील संस्थापकाचे मिनिमलिस्ट पोर्ट्रेट",
    objectPosition: "50% 22%",
    row: 3,
    order: 2,
    isTemporaryAsset: true,
  },
  {
    id: "gallery-r3-03",
    src: row3CafeFounder,
    alt: "Warm editorial portrait captured in a boutique café",
    altMr: "बुटिक कॅफेमध्ये टिपलेले उबदार संपादकीय पोर्ट्रेट",
    objectPosition: "50% 24%",
    row: 3,
    order: 3,
    isTemporaryAsset: true,
  },
  {
    id: "gallery-r3-04",
    src: row3StudioCollab,
    alt: "Creative agency team collaborating around a studio workspace",
    altMr: "स्टुडिओमध्ये एकत्र चर्चा करणारी सर्जनशील एजन्सी टीम",
    objectPosition: "52% 35%",
    row: 3,
    order: 4,
    isTemporaryAsset: true,
  },
] as const;

export const PHOTO_GALLERY_ROWS: Readonly<Record<GalleryRowId, PhotoGalleryItem[]>> = {
  1: getOrderedRowPhotos(PHOTO_GALLERY_ITEMS, 1),
  2: getOrderedRowPhotos(PHOTO_GALLERY_ITEMS, 2),
  3: getOrderedRowPhotos(PHOTO_GALLERY_ITEMS, 3),
};
