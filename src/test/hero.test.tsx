import type { ReactNode } from "react";
import { act, cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Hero } from "@/components/vevanta/Hero";
import { WHATSAPP_CONTACT_URL } from "@/lib/contact";
import { FOUNDER_HERO_ARTWORK } from "@/lib/hero";
import { setLang } from "@/lib/i18n";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    hash,
    children,
    ...rest
  }: {
    to?: string;
    hash?: string;
    children?: ReactNode;
    [key: string]: unknown;
  }) => {
    const href = `${to ?? "/"}${hash ? `#${hash}` : ""}`;
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  },
}));

beforeEach(() => {
  setLang("en");
});

afterEach(() => {
  cleanup();
  setLang("en");
});

describe("Founder-led Hero section", () => {
  it("renders the optimized transparent founder artwork without any hero video or play button", () => {
    const { container } = render(<Hero />);

    const section = container.querySelector("section#hero");
    expect(section).not.toBeNull();
    expect(section?.className).toContain("bg-[#FFFFFF]");
    expect(container.querySelector("video")).toBeNull();
    expect(screen.queryByRole("button", { name: /play/i })).not.toBeInTheDocument();

    const img = screen.getByRole("img", { name: FOUNDER_HERO_ARTWORK.altEn });
    expect(img).toHaveAttribute("src", "/assets/founder-satish-patil.webp");
    expect(img).toHaveAttribute("width", String(FOUNDER_HERO_ARTWORK.width));
    expect(img).toHaveAttribute("height", String(FOUNDER_HERO_ARTWORK.height));
    expect(img).toHaveAttribute("loading", "eager");
    expect(img.className).toContain("object-contain");
    expect(img.className).not.toContain("object-cover");
  });

  it("preserves existing hero messaging and renders exactly one Contact Us CTA", () => {
    render(<Hero />);

    expect(screen.getByText("Result-Driven Digital Marketing")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Brands That\s*Grow\s*With\s*Strategy\./,
    );
    expect(
      screen.getByText(
        "We help businesses build their online presence, reach the right audience, and turn digital attention into measurable growth.",
      ),
    ).toBeInTheDocument();

    const ctaGroup = screen.getByTestId("hero-cta-group");
    const links = within(ctaGroup).getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAccessibleName("Contact Us");
    expect(links[0]).toHaveAttribute("href", WHATSAPP_CONTACT_URL);
    expect(links[0]).toHaveAttribute("target", "_blank");
    expect(links[0]).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.queryByRole("link", { name: /get started/i })).not.toBeInTheDocument();
  });

  it("translates hero artwork alt text, copy, and CTA cleanly into Marathi", () => {
    render(<Hero />);

    act(() => {
      setLang("mr");
    });

    expect(screen.getByRole("img", { name: FOUNDER_HERO_ARTWORK.altMr })).toBeInTheDocument();
    expect(screen.getByText("परिणामकारक डिजिटल मार्केटिंग")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("ब्रँड्स जे वाढतातरणनीतीसह.");

    const ctaGroup = screen.getByTestId("hero-cta-group");
    const links = within(ctaGroup).getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAccessibleName("संपर्क करा");
    expect(links[0]).toHaveAttribute("href", WHATSAPP_CONTACT_URL);
    expect(links[0]).toHaveAttribute("target", "_blank");
    expect(links[0]).toHaveAttribute("rel", "noopener noreferrer");
  });
});
