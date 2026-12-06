import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { Services } from "@/components/vevanta/Services";
import { setLang } from "@/lib/i18n";
import { SERVICES, getLocalizedServices } from "@/lib/services";

const EXPECTED_TITLES = [
  "Social Media Marketing",
  "Content & Reels Creation",
  "Graphic Design",
  "Branding & Identity",
  "Website Development",
  "Digital Advertising",
];

beforeEach(() => {
  setLang("en");
});

afterEach(() => {
  cleanup();
  setLang("en");
});

describe("Services data and localization", () => {
  it("preserves all six services in their exact original order", () => {
    expect(SERVICES).toHaveLength(6);
    expect(SERVICES.map((service) => service.title.en)).toEqual(EXPECTED_TITLES);
  });

  it("provides complete English and Marathi copy with 3 to 4 deliverables each", () => {
    const devanagari = /[\u0900-\u097f]/;

    for (const service of SERVICES) {
      expect(service.title.en.trim().length).toBeGreaterThan(0);
      expect(service.title.mr).toMatch(devanagari);
      expect(service.description.en.trim().length).toBeGreaterThan(0);
      expect(service.description.mr).toMatch(devanagari);
      expect(service.deliverables.length).toBeGreaterThanOrEqual(3);
      expect(service.deliverables.length).toBeLessThanOrEqual(4);

      for (const item of service.deliverables) {
        expect(item.en.trim().length).toBeGreaterThan(0);
        expect(item.mr).toMatch(devanagari);
      }
    }
  });

  it("preserves the existing Social Media Marketing route without inventing links", () => {
    const en = getLocalizedServices("en");
    const linked = en.filter((service) => service.href !== undefined);
    expect(linked).toHaveLength(1);
    expect(linked[0]?.id).toBe("social-media-marketing");
    expect(linked[0]?.href).toBe("/social-media-marketing");
  });
});

describe("Services section component", () => {
  it("renders the editorial header, all six cards, and visible deliverable lists", () => {
    render(<Services />);

    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading).toHaveTextContent("Everything your brand needs to grow.");

    const articles = screen.getAllByRole("article");
    expect(articles).toHaveLength(6);

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", "/social-media-marketing");
    expect(links[0]).toHaveAccessibleName("Social Media Marketing");

    for (const service of SERVICES) {
      const card = screen.getByTestId(`service-card-${service.id}`);
      expect(within(card).getByRole("heading", { level: 3, name: service.title.en })).toBeVisible();
      expect(within(card).getByText(service.description.en)).toBeVisible();
      expect(within(card).getByText("What you get")).toBeVisible();

      const listItems = within(card).getAllByRole("listitem");
      expect(listItems).toHaveLength(service.deliverables.length);
    }
  });

  it("switches cleanly to Marathi across headings, descriptions, and deliverables", () => {
    setLang("mr");
    render(<Services />);

    expect(screen.getByText("आमच्या सेवा")).toBeVisible();
    expect(screen.getAllByText("तुम्हाला काय मिळते")).toHaveLength(6);

    const mrServices = getLocalizedServices("mr");
    for (const service of mrServices) {
      const card = screen.getByTestId(`service-card-${service.id}`);
      expect(within(card).getByRole("heading", { level: 3, name: service.title })).toBeVisible();
      expect(within(card).getByText(service.description)).toBeVisible();
      for (const item of service.deliverables) {
        expect(within(card).getByText(item)).toBeVisible();
      }
    }
  });
});
