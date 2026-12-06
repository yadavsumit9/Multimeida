import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Stories } from "@/components/vevanta/Stories";
import { createInitialSeedStories, type ClientStoryRecord } from "@/lib/client-stories";
import { setLang } from "@/lib/i18n";

function renderStories(initialStories: ClientStoryRecord[]) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <Stories initialStories={initialStories} />
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  setLang("en");
  // jsdom doesn't implement HTMLMediaElement.prototype.pause
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => undefined);
});

afterEach(() => {
  cleanup();
  setLang("en");
  vi.restoreAllMocks();
});

describe("Public Client Stories 3-slot carousel", () => {
  it("renders exactly 3 pagination indicators and navigates circularly through all 3 stories", () => {
    const stories = createInitialSeedStories();
    renderStories(stories);

    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(3);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Arjun Mehta")).toBeInTheDocument();

    // Next -> Story 2
    fireEvent.click(screen.getByRole("button", { name: "Next story" }));
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Riya Kapoor")).toBeInTheDocument();

    // Next -> Story 3
    fireEvent.click(screen.getByRole("button", { name: "Next story" }));
    expect(tabs[2]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Vikram Shah")).toBeInTheDocument();

    // Next -> wraps smoothly back to Story 1
    fireEvent.click(screen.getByRole("button", { name: "Next story" }));
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Arjun Mehta")).toBeInTheDocument();
  });

  it("plays only the selected story video on click and stops playback when navigating away", () => {
    const stories = createInitialSeedStories().map((s, idx) => ({
      ...s,
      videoPublicUrl: `/api/media/slot-${idx + 1}-video.mp4`,
      thumbnailPublicUrl: `/api/media/slot-${idx + 1}-thumb.webp`,
    }));

    const { container } = renderStories(stories);

    // Thumbnails load first; no <video> elements mounted before user clicks Play
    expect(container.querySelectorAll("video")).toHaveLength(0);

    // Click Play on active Story 1
    fireEvent.click(screen.getByRole("button", { name: /Play Zero to Brand by Arjun Mehta/i }));

    const videos = container.querySelectorAll("video");
    expect(videos).toHaveLength(1);
    expect(videos[0]).toHaveAttribute("src", "/api/media/slot-1-video.mp4");
    expect(videos[0]).toHaveAttribute("controls");
    expect(videos[0]).toHaveAttribute("playsinline");

    // Switching to Next story stops/unmounts the previous video
    fireEvent.click(screen.getByRole("button", { name: "Next story" }));
    expect(container.querySelectorAll("video")).toHaveLength(0);
    expect(screen.getByText("Riya Kapoor")).toBeInTheDocument();
  });
});
