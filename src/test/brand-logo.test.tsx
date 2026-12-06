import { act, cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { BRAND_ASSETS, BrandLogo } from "@/components/vevanta/BrandLogo";
import { Footer } from "@/components/vevanta/Footer";
import { Header } from "@/components/vevanta/Header";
import { setLang } from "@/lib/i18n";

beforeEach(() => {
  setLang("en");
});

afterEach(() => {
  cleanup();
  setLang("en");
});

describe("Official BrandLogo & Wordmark integration", () => {
  it("renders circular logo on the left and official wordmark on the right inside one homepage link", () => {
    render(<BrandLogo variant="header" />);

    const link = screen.getByRole("link", { name: "Multimedia Marketing home" });
    expect(link).toHaveAttribute("href", "/");

    const imgs = link.querySelectorAll("img");
    expect(imgs).toHaveLength(2);

    // Left: circular logo mark (decorative so screen readers don't hear duplicate brand text)
    expect(imgs[0]).toHaveAttribute("src", BRAND_ASSETS.logoMark.src);
    expect(imgs[0]).toHaveAttribute("alt", "");
    expect(imgs[0]).toHaveAttribute("aria-hidden", "true");
    expect(imgs[0]).toHaveAttribute("width", String(BRAND_ASSETS.logoMark.width));
    expect(imgs[0]).toHaveAttribute("height", String(BRAND_ASSETS.logoMark.height));
    expect(imgs[0]?.className).toContain("object-contain");

    // Right: official Multimedia Marketing TM wordmark
    expect(imgs[1]).toHaveAttribute("src", BRAND_ASSETS.wordmark.src);
    expect(imgs[1]).toHaveAttribute("alt", "Multimedia Marketing");
    expect(imgs[1]).toHaveAttribute("width", String(BRAND_ASSETS.wordmark.width));
    expect(imgs[1]).toHaveAttribute("height", String(BRAND_ASSETS.wordmark.height));
    expect(imgs[1]?.className).toContain("object-contain");

    // Only one accessible img inside the brand lockup (no duplicate screen-reader text)
    expect(within(link).getAllByRole("img")).toHaveLength(1);
  });

  it("uses slightly more prominent sizing in the footer variant than the header variant", () => {
    const { container } = render(
      <>
        <div data-testid="header-slot">
          <BrandLogo variant="header" />
        </div>
        <div data-testid="footer-slot">
          <BrandLogo variant="footer" />
        </div>
      </>,
    );

    const headerImgs = container.querySelectorAll('[data-testid="header-slot"] img');
    const footerImgs = container.querySelectorAll('[data-testid="footer-slot"] img');

    expect(headerImgs[0]?.className).toContain("lg:h-11");
    expect(headerImgs[1]?.className).toContain("lg:w-[162px]");
    expect(footerImgs[0]?.className).toContain("md:h-[50px]");
    expect(footerImgs[1]?.className).toContain("md:w-[184px]");
  });

  it("integrates cleanly in Header and Footer with zero legacy broken asset paths and Marathi labels", () => {
    const { container } = render(
      <>
        <Header />
        <Footer />
      </>,
    );

    const allImgs = Array.from(container.querySelectorAll("img"));
    expect(allImgs.length).toBeGreaterThanOrEqual(4);
    for (const img of allImgs) {
      expect(img.getAttribute("src")).not.toContain("__l5e/assets-v1");
    }

    const brandLinks = screen.getAllByRole("link", { name: "Multimedia Marketing home" });
    // Header bar and footer (closed mobile drawer is hidden from screen readers via aria-hidden)
    expect(brandLinks).toHaveLength(2);

    act(() => {
      setLang("mr");
    });

    const mrLinks = screen.getAllByRole("link", {
      name: "मल्टिमीडिया मार्केटिंग मुख्यपृष्ठ",
    });
    expect(mrLinks).toHaveLength(2);
  });
});
