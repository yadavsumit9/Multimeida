import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { WHATSAPP_CONTACT_URL } from "@/lib/contact";
import { setLang } from "@/lib/i18n";
import { Route as IndexRoute } from "@/routes/index";

vi.mock("@tanstack/react-start", () => ({
  useServerFn: () => vi.fn(),
  createServerFn: () => ({
    inputValidator: () => ({
      handler: () => vi.fn(),
    }),
  }),
}));

function renderHome() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const rootRoute = createRootRoute({
    component: () => <Outlet />,
  });
  const IndexComponent = IndexRoute.options.component;
  const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    ...(IndexComponent ? { component: IndexComponent } : {}),
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([homeRoute]),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  setLang("en");
  vi.stubGlobal(
    "fetch",
    vi.fn(() =>
      Promise.resolve(
        new Response(JSON.stringify({ ok: true, stories: [] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      ),
    ),
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  setLang("en");
});

describe("Hero CTA and floating social controls", () => {
  it("renders a single Contact Us CTA in the hero and removes Get Started", async () => {
    renderHome();

    const heroCtaGroup = await screen.findByTestId("hero-cta-group");
    const links = within(heroCtaGroup).getAllByRole("link");
    expect(links).toHaveLength(1);

    const cta = links[0];
    expect(cta).toHaveAccessibleName("Contact Us");
    expect(cta).toHaveAttribute("href", WHATSAPP_CONTACT_URL);
    expect(cta).toHaveAttribute("target", "_blank");
    expect(cta).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.queryByRole("link", { name: /get started/i })).not.toBeInTheDocument();

    const arrowSvg = cta?.querySelector("svg");
    expect(arrowSvg).toHaveAttribute("aria-hidden", "true");
  });

  it("renders the translated Marathi CTA label without duplicating buttons", async () => {
    setLang("mr");
    renderHome();

    const heroCtaGroup = await screen.findByTestId("hero-cta-group");
    await waitFor(() => {
      const links = within(heroCtaGroup).getAllByRole("link");
      expect(links).toHaveLength(1);
      expect(links[0]).toHaveAccessibleName("संपर्क करा");
      expect(links[0]).toHaveAttribute("href", WHATSAPP_CONTACT_URL);
    });
    expect(screen.queryByRole("link", { name: /सुरुवात करा/ })).not.toBeInTheDocument();
  });

  it("removes the floating Instagram button while connecting the floating WhatsApp button and Contact Us CTAs to WhatsApp", async () => {
    const { container } = renderHome();

    await screen.findByTestId("hero-cta-group");

    // No fixed bottom-left floating Instagram button
    expect(container.querySelector("a.fixed.bottom-5.left-5")).toBeNull();
    const fixedLinks = Array.from(container.querySelectorAll("a.fixed"));
    expect(fixedLinks).toHaveLength(1);
    expect(fixedLinks[0]).toHaveAccessibleName("Chat on WhatsApp");
    expect(fixedLinks[0]).toHaveAttribute("href", WHATSAPP_CONTACT_URL);
    expect(fixedLinks[0]).toHaveAttribute("target", "_blank");
    expect(fixedLinks[0]).toHaveAttribute("rel", "noopener noreferrer");

    // All Contact Us buttons on homepage point directly to WhatsApp
    const contactUsLinks = screen.getAllByRole("link", { name: "Contact Us" });
    expect(contactUsLinks.length).toBeGreaterThanOrEqual(2);
    for (const link of contactUsLinks) {
      expect(link).toHaveAttribute("href", WHATSAPP_CONTACT_URL);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }

    // Footer Instagram link remains intact
    const footer = container.querySelector("footer");
    expect(footer).not.toBeNull();
    const footerInstagram = within(footer as HTMLElement).getByRole("link", { name: "Instagram" });
    expect(footerInstagram).toHaveAttribute(
      "href",
      "https://www.instagram.com/multimedia.marketing_1",
    );
  });
});
