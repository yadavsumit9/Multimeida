import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AboutContact } from "@/components/vevanta/AboutContact";
import {
  CONTACT_INFO,
  INITIAL_CONTACT_VALUES,
  SERVICE_OPTIONS,
  translateContactError,
  validateContactInput,
} from "@/lib/contact";
import { setLang } from "@/lib/i18n";

const mockSubmit = vi.fn();

vi.mock("@tanstack/react-start", () => ({
  useServerFn: () => mockSubmit,
  createServerFn: () => ({
    inputValidator: () => ({
      handler: () => vi.fn(),
    }),
  }),
}));

beforeEach(() => {
  setLang("en");
  mockSubmit.mockReset();
});

afterEach(() => {
  cleanup();
  setLang("en");
});

describe("Contact validation and configuration", () => {
  it("validates required name, email format, and message fields", () => {
    expect(validateContactInput(INITIAL_CONTACT_VALUES)).toBe("Please enter your name.");
    expect(validateContactInput({ ...INITIAL_CONTACT_VALUES, name: "Aarav" })).toBe(
      "Please enter a valid email address.",
    );
    expect(
      validateContactInput({
        ...INITIAL_CONTACT_VALUES,
        name: "Aarav",
        email: "invalid-email",
      }),
    ).toBe("Please enter a valid email address.");
    expect(
      validateContactInput({
        ...INITIAL_CONTACT_VALUES,
        name: "Aarav",
        email: "aarav@example.com",
      }),
    ).toBe("Please write a short message.");
    expect(
      validateContactInput({
        ...INITIAL_CONTACT_VALUES,
        name: "Aarav",
        email: "aarav@example.com",
        message: "We need a website.",
      }),
    ).toBe("");
  });

  it("translates known validation and backend errors into Marathi", () => {
    expect(translateContactError("Please enter your name.", "mr")).toMatch(/[\u0900-\u097f]/);
    expect(translateContactError("Please enter a valid email address.", "mr")).toMatch(
      /[\u0900-\u097f]/,
    );
    expect(translateContactError("Please write a short message.", "mr")).toMatch(/[\u0900-\u097f]/);
  });

  it("preserves all seven verified service options with Marathi labels", () => {
    expect(SERVICE_OPTIONS).toHaveLength(7);
    for (const option of SERVICE_OPTIONS) {
      expect(option.value.length).toBeGreaterThan(0);
      expect(option.labelEn.length).toBeGreaterThan(0);
      expect(option.labelMr).toMatch(/[\u0900-\u097f]/);
    }
  });
});

describe("AboutContact unified section", () => {
  it("renders unique #about and #contact anchors, verified direct contact links, and Google Map", () => {
    const { container } = render(<AboutContact />);

    expect(container.querySelectorAll("#about")).toHaveLength(1);
    expect(container.querySelectorAll("#contact")).toHaveLength(1);
    expect(container.querySelectorAll("#studio-location")).toHaveLength(1);

    expect(CONTACT_INFO.phoneDisplay).toBe("+91 92261 12790");
    expect(CONTACT_INFO.phoneHref).toBe("tel:+919226112790");
    expect(CONTACT_INFO.whatsappHref).toBe("https://wa.me/919226112790?text=Hello");
    expect(CONTACT_INFO.email).toBe("contact@multimediamarketing.in");
    expect(CONTACT_INFO.emailHref).toBe("mailto:contact@multimediamarketing.in");
    expect(CONTACT_INFO.addressEn).toBe(
      "Near MB Zawar Classes, Ring Road, Jalgaon, Maharashtra – 425001, India.",
    );

    expect(
      screen.getByRole("link", { name: new RegExp(CONTACT_INFO.phoneDisplay.replace("+", "\\+")) }),
    ).toHaveAttribute("href", CONTACT_INFO.phoneHref);
    expect(screen.getByRole("link", { name: /WhatsApp/i })).toHaveAttribute(
      "href",
      CONTACT_INFO.whatsappHref,
    );
    expect(screen.getByRole("link", { name: new RegExp(CONTACT_INFO.email) })).toHaveAttribute(
      "href",
      CONTACT_INFO.emailHref,
    );
    expect(screen.getByRole("link", { name: /Our Studio/i })).toHaveAttribute(
      "href",
      CONTACT_INFO.mapsLink,
    );
    expect(screen.getByRole("link", { name: /Open in Google Maps/i })).toHaveAttribute(
      "href",
      CONTACT_INFO.mapsLink,
    );

    const iframe = container.querySelector("iframe");
    expect(iframe).not.toBeNull();
    expect(iframe).toHaveAttribute("src", CONTACT_INFO.mapEmbed);
    expect(iframe).toHaveAttribute("loading", "lazy");
  });

  it("shows accessible validation errors without calling backend and preserves values across language switch", () => {
    render(<AboutContact />);

    const nameInput = screen.getByLabelText(/Your name/i);
    fireEvent.change(nameInput, { target: { value: "Priya Patil" } });

    const submitButton = screen.getByRole("button", { name: /Send Message/i });
    fireEvent.click(submitButton);

    expect(mockSubmit).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent("Please enter a valid email address.");

    // Switching language to Marathi preserves entered input value
    act(() => {
      setLang("mr");
    });
    expect(screen.getByLabelText(/तुमचे नाव/)).toHaveValue("Priya Patil");
    expect(screen.getByRole("alert")).toHaveTextContent("कृपया योग्य ईमेल पत्ता लिहा.");
  });

  it("submits verified payload through submitContactMessage and shows success state only when ok", async () => {
    mockSubmit.mockResolvedValueOnce({ ok: true });

    render(<AboutContact />);

    fireEvent.change(screen.getByLabelText(/Your name/i), { target: { value: "Rohan Joshi" } });
    fireEvent.change(screen.getByLabelText(/Email address/i), {
      target: { value: "rohan@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/Phone number/i), {
      target: { value: "+91 98765 43210" },
    });
    fireEvent.change(screen.getByLabelText(/Service/i), {
      target: { value: "Website Development" },
    });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: "Looking for a business website in Jalgaon." },
    });

    fireEvent.click(screen.getByRole("button", { name: /Send Message/i }));

    expect(await screen.findByText(/Message sent/i)).toBeVisible();
    expect(mockSubmit).toHaveBeenCalledWith({
      data: {
        name: "Rohan Joshi",
        email: "rohan@example.com",
        phone: "+91 98765 43210",
        service: "Website Development",
        message: "Looking for a business website in Jalgaon.",
      },
    });
  });
});
