import { describe, expect, it } from "vitest";
import {
  CLIENT_STORY_SLOTS,
  createInitialSeedStories,
  formatStoryRoleLine,
  isSafeMediaUrl,
  isSafeStoragePath,
  isValidMediaFilename,
  parseStorySlot,
  validateMediaUploadMeta,
  validateStoryUpdatePayload,
  verifyMediaMagicBytes,
} from "@/lib/client-stories";

describe("Client Stories validation & security helpers", () => {
  it("enforces strictly three valid story slots (1, 2, 3)", () => {
    expect(CLIENT_STORY_SLOTS).toEqual([1, 2, 3]);
    expect(createInitialSeedStories()).toHaveLength(3);

    expect(parseStorySlot(1)).toBe(1);
    expect(parseStorySlot("2")).toBe(2);
    expect(parseStorySlot("3")).toBe(3);

    expect(parseStorySlot(0)).toBeNull();
    expect(parseStorySlot(4)).toBeNull();
    expect(parseStorySlot("5")).toBeNull();
    expect(parseStorySlot("abc")).toBeNull();
  });

  it("blocks unsafe URLs and path-traversal storage references", () => {
    expect(isSafeMediaUrl("/api/media/slot-1-video.mp4")).toBe(true);
    expect(isSafeMediaUrl("https://cdn.example.com/video.mp4")).toBe(true);
    expect(isSafeMediaUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeMediaUrl("data:text/html,<script>alert(1)</script>")).toBe(false);
    expect(isSafeMediaUrl("//evil.example.com/video.mp4")).toBe(false);

    expect(isSafeStoragePath("stories/slot-1-video-123.mp4")).toBe(true);
    expect(isSafeStoragePath("../etc/passwd")).toBe(false);
    expect(isSafeStoragePath("/etc/passwd")).toBe(false);

    expect(isValidMediaFilename("slot-1-video-1234-abcdef.mp4")).toBe(true);
    expect(isValidMediaFilename("../slot-1-video.mp4")).toBe(false);
    expect(isValidMediaFilename("payload.svg")).toBe(false);
    expect(isValidMediaFilename("payload.html")).toBe(false);
  });

  it("validates story update payloads and rejects malicious URLs", () => {
    const valid = validateStoryUpdatePayload({
      episodeLabel: "EP - 1",
      episodeTitle: "From Local to Iconic",
      clientName: "Priya Deshmukh",
      businessName: "Jalgaon Jewels",
      designation: "Founder",
      videoStoragePath: "slot-1-video.mp4",
      videoPublicUrl: "/api/media/slot-1-video.mp4",
      thumbnailStoragePath: "slot-1-thumbnail.webp",
      thumbnailPublicUrl: "/api/media/slot-1-thumbnail.webp",
      accessibleDescription: "Priya shares her growth story.",
      isPublished: true,
    });
    expect(valid.ok).toBe(true);

    const badUrl = validateStoryUpdatePayload({
      episodeLabel: "EP - 1",
      episodeTitle: "Test",
      clientName: "Test",
      videoPublicUrl: "javascript:alert(1)",
    });
    expect(badUrl.ok).toBe(false);
  });

  it("verifies MIME/size limits and binary magic bytes to block spoofed uploads", () => {
    expect(
      validateMediaUploadMeta({
        kind: "video",
        mimeType: "video/mp4",
        sizeBytes: 5 * 1024 * 1024,
        maxVideoMb: 100,
      }).ok,
    ).toBe(true);

    expect(
      validateMediaUploadMeta({
        kind: "video",
        mimeType: "video/mp4",
        sizeBytes: 120 * 1024 * 1024,
        maxVideoMb: 100,
      }).ok,
    ).toBe(false);

    expect(
      validateMediaUploadMeta({
        kind: "thumbnail",
        mimeType: "image/svg+xml",
        sizeBytes: 2048,
      }).ok,
    ).toBe(false);

    // Real MP4 header (bytes 4..7 = 'ftyp')
    const mp4Bytes = new Uint8Array([
      0, 0, 0, 0x18, 0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6f, 0x6d,
    ]);
    expect(verifyMediaMagicBytes(mp4Bytes, "mp4")).toBe(true);

    // Spoofed HTML renamed as .mp4
    const fakeHtml = new TextEncoder().encode("<html><script>alert(1)</script></html>");
    expect(verifyMediaMagicBytes(fakeHtml, "mp4")).toBe(false);
    expect(verifyMediaMagicBytes(fakeHtml, "jpg")).toBe(false);

    // Real WebM EBML header
    const webmBytes = new Uint8Array([
      0x1a, 0x45, 0xdf, 0xa3, 0x9f, 0x42, 0x86, 0x81, 0x01, 0, 0, 0,
    ]);
    expect(verifyMediaMagicBytes(webmBytes, "webm")).toBe(true);

    // Real PNG header
    const pngBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
    expect(verifyMediaMagicBytes(pngBytes, "png")).toBe(true);
  });

  it("formats client designation and business name cleanly", () => {
    expect(formatStoryRoleLine("Founder", "Jalgaon Jewels")).toBe("Founder, Jalgaon Jewels");
    expect(formatStoryRoleLine("Owner", "")).toBe("Owner");
    expect(formatStoryRoleLine("", "Café Chain")).toBe("Café Chain");
  });
});
