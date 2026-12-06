import s1 from "@/assets/story1.jpg";
import s2 from "@/assets/story2.jpg";
import s3 from "@/assets/story3.jpg";
import type { StorySlotPosition } from "./client-stories";

const DEFAULT_SLOT_THUMBNAILS: Record<StorySlotPosition, string> = {
  1: s1,
  2: s2,
  3: s3,
};

export function getStoryThumbnailSrc(
  slotPosition: StorySlotPosition,
  thumbnailPublicUrl: string | null | undefined,
): string {
  if (thumbnailPublicUrl && thumbnailPublicUrl.trim().length > 0) {
    return thumbnailPublicUrl;
  }
  return DEFAULT_SLOT_THUMBNAILS[slotPosition];
}
