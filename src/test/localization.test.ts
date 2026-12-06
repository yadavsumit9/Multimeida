import { describe, expect, it } from "vitest";
import { POSTS, POSTS_MR } from "@/lib/learn";
import { PORTFOLIO, PORTFOLIO_MR } from "@/lib/portfolio";

describe("Complete Marathi content", () => {
  it("translates every article section while preserving navigation", () => {
    expect(POSTS_MR).toHaveLength(POSTS.length);
    POSTS.forEach((post, index) => {
      const translated = POSTS_MR[index];
      expect(translated?.slug).toBe(post.slug);
      expect(translated?.image).toBe(post.image);
      expect(translated?.sections).toHaveLength(post.sections.length);
      expect(translated?.takeaways).toHaveLength(post.takeaways.length);
      expect(translated?.title).toMatch(/[\u0900-\u097f]/);
      translated?.sections.forEach((section, i) => {
        expect(section.paragraphs).toHaveLength(post.sections[i]?.paragraphs.length ?? 0);
        expect(section.heading).toMatch(/[\u0900-\u097f]/);
        section.paragraphs.forEach((paragraph) => expect(paragraph).toMatch(/[\u0900-\u097f]/));
      });
    });
  });

  it("translates every portfolio item without changing destinations", () => {
    expect(PORTFOLIO_MR).toHaveLength(PORTFOLIO.length);
    PORTFOLIO_MR.forEach((project, index) => {
      expect(project.url).toBe(PORTFOLIO[index]?.url);
      for (const text of [project.title, project.category, project.copy, project.alt]) {
        expect(text).toMatch(/[\u0900-\u097f]/);
      }
    });
  });
});