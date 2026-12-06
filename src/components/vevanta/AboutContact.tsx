import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useLang, useT } from "@/lib/i18n";
import {
  CONTACT_INFO,
  INITIAL_CONTACT_VALUES,
  SERVICE_OPTIONS,
  translateContactError,
  validateContactInput,
  type ContactFormValues,
} from "@/lib/contact";
import { submitContactMessage } from "@/lib/contact.functions";

function ProjectEnquiryForm() {
  const lang = useLang();
  const t = useT();
  const submit = useServerFn(submitContactMessage);

  const [values, setValues] = useState<ContactFormValues>(INITIAL_CONTACT_VALUES);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const isSending = status === "sending";

  function updateField<K extends keyof ContactFormValues>(field: K, value: ContactFormValues[K]) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (status === "error") {
      setStatus("idle");
      setError("");
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSending) return;

    const validationError = validateContactInput(values);
    if (validationError) {
      setStatus("error");
      setError(validationError);
      return;
    }

    setStatus("sending");
    setError("");

    try {
      const result = await submit({
        data: {
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          service: values.service.trim(),
          message: values.message.trim(),
        },
      });
      if (result.ok) {
        setStatus("sent");
        setValues(INITIAL_CONTACT_VALUES);
      } else {
        setStatus("error");
        setError(result.error);
      }
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex h-full min-h-[460px] flex-col items-center justify-center rounded-[24px] border border-border bg-card p-6 text-center shadow-[0_1px_2px_rgba(16,24,40,0.04),0_14px_36px_-20px_rgba(16,24,40,0.1)] sm:p-8 lg:rounded-[28px] lg:p-10"
      >
        <span className="grid h-16 w-16 place-items-center rounded-2xl border border-primary/15 bg-[#EDF3FF] text-primary">
          <CheckCircle2 aria-hidden="true" className="h-8 w-8" strokeWidth={1.8} />
        </span>
        <h3 className="mt-6 text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-[1.75rem]">
          {t("Message sent", "संदेश पाठवला")}
          <span className="text-accent">.</span>
        </h3>
        <p className="mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-muted-foreground sm:text-base">
          {t(
            "Thanks for reaching out — our team will get back to you shortly. For a faster reply, connect with us on WhatsApp.",
            "संपर्क केल्याबद्दल धन्यवाद. आमची टीम लवकरच उत्तर देईल. त्वरित उत्तरासाठी व्हॉट्सॲपवर संदेश पाठवा.",
          )}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={CONTACT_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#2165EC] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-4px_rgba(33,101,236,0.28)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 motion-reduce:transition-none"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
            {t("Chat on WhatsApp", "व्हॉट्सॲपवर संवाद साधा")}
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="inline-flex min-h-[48px] items-center rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {t("Send another message", "आणखी एक संदेश पाठवा")}
          </button>
        </div>
      </div>
    );
  }

  const inputClass =
    "h-[50px] w-full rounded-[12px] border border-border bg-[#F8FAFC] px-4 text-base text-foreground placeholder:text-muted-foreground/65 outline-none transition-[border-color,background-color,box-shadow] duration-200 focus:border-primary focus:bg-card focus:ring-2 focus:ring-primary/15 sm:text-[0.9375rem]";

  const labelClass = "mb-2 block text-[0.8125rem] font-medium text-foreground/90 sm:text-sm";

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="contact-form-heading"
      className="flex h-full flex-col rounded-[22px] border border-border bg-card p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_14px_36px_-20px_rgba(16,24,40,0.1)] sm:rounded-[24px] sm:p-8 lg:rounded-[28px] lg:p-10"
    >
      <div>
        <h3
          id="contact-form-heading"
          className="text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-foreground sm:text-[1.75rem]"
        >
          {t("Tell us about your project", "तुमच्या प्रकल्पाबद्दल आम्हाला सांगा")}
          <span className="text-accent">.</span>
        </h3>
        <p className="mt-2.5 text-[0.9375rem] leading-[1.6] text-muted-foreground">
          {t(
            "We'd love to hear what you have in mind. Share a few details and our team will get in touch.",
            "तुमच्या मनात काय आहे ते जाणून घ्यायला आम्हाला आवडेल. थोडी माहिती द्या, आमची टीम तुमच्याशी संपर्क साधेल.",
          )}
        </p>
      </div>

      <div className="mt-7 flex flex-1 flex-col gap-4 sm:grid sm:grid-cols-2 sm:gap-5">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            {t("Your name", "तुमचे नाव")}{" "}
            <span className="text-primary" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={120}
            required
            value={values.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder={t("Full name", "पूर्ण नाव")}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClass}>
            {t("Email address", "ईमेल पत्ता")}{" "}
            <span className="text-primary" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={255}
            required
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder={t("you@example.com", "तुमचा ईमेल पत्ता")}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className={labelClass}>
            {t("Phone number", "फोन नंबर")}
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={40}
            value={values.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="+91 00000 00000"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="contact-service" className={labelClass}>
            {t("Service", "सेवा")}
          </label>
          <div className="relative">
            <select
              id="contact-service"
              name="service"
              value={values.service}
              onChange={(e) => updateField("service", e.target.value)}
              className={`${inputClass} appearance-none pr-10`}
            >
              <option value="">{t("Select a service", "सेवा निवडा")}</option>
              {SERVICE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {lang === "mr" ? option.labelMr : option.labelEn}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
          </div>
        </div>

        <div className="flex flex-col sm:col-span-2">
          <label htmlFor="contact-message" className={labelClass}>
            {t("Message", "संदेश")}{" "}
            <span className="text-primary" aria-hidden="true">
              *
            </span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            maxLength={2000}
            rows={5}
            required
            value={values.message}
            onChange={(e) => updateField("message", e.target.value)}
            placeholder={t(
              "Tell us a little about your business, goals or timeline...",
              "तुमचा व्यवसाय, उद्दिष्टे किंवा प्रकल्पाबद्दल थोडी माहिती सांगा...",
            )}
            className="min-h-[144px] w-full flex-1 resize-y rounded-[12px] border border-border bg-[#F8FAFC] px-4 py-3.5 text-base leading-relaxed text-foreground placeholder:text-muted-foreground/65 outline-none transition-[border-color,background-color,box-shadow] duration-200 focus:border-primary focus:bg-card focus:ring-2 focus:ring-primary/15 sm:text-[0.9375rem] lg:min-h-[172px]"
          />
        </div>
      </div>

      {status === "error" && error && (
        <div
          role="alert"
          aria-live="polite"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-destructive/25 bg-destructive/[0.06] px-4 py-3 text-sm font-medium text-destructive"
        >
          <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{translateContactError(error, lang)}</span>
        </div>
      )}

      <div className="mt-6 pt-1">
        <button
          type="submit"
          disabled={isSending}
          className="group relative inline-flex h-[54px] w-full select-none touch-manipulation items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#2165EC] bg-[linear-gradient(135deg,#286BF0_0%,#1959E5_100%)] px-7 text-base font-semibold tracking-[-0.01em] text-white shadow-[0_8px_20px_-4px_rgba(33,101,236,0.28),0_2px_6px_-1px_rgba(25,89,229,0.16),inset_0_1px_0_rgba(255,255,255,0.18)] transition-[transform,box-shadow,opacity] duration-200 ease-out hover:-translate-y-[1.5px] hover:shadow-[0_12px_26px_-4px_rgba(25,89,229,0.34),0_4px_10px_-2px_rgba(25,89,229,0.2)] active:translate-y-0 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2165EC] focus-visible:ring-offset-2 focus-visible:ring-offset-card disabled:cursor-not-allowed disabled:opacity-65 disabled:hover:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
          {isSending ? (
            <>
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
              <span>{t("Sending...", "पाठवत आहोत...")}</span>
            </>
          ) : (
            <>
              <span>{t("Send Message", "संदेश पाठवा")}</span>
              <ArrowRight
                aria-hidden="true"
                strokeWidth={2}
                className="h-[18px] w-[18px] transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export function AboutContact() {
  const lang = useLang();
  const t = useT();
  const isMarathi = lang === "mr";

  return (
    <section
      aria-labelledby="about-contact-heading"
      className="bg-[#F5F8FC] py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-5 md:px-8">
        {/* Section introduction */}
        <div className="grid gap-3.5 sm:gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end lg:gap-12">
          <div>
            <div className="flex items-center gap-3 text-primary">
              <span
                aria-hidden="true"
                className="h-[1.5px] w-7 shrink-0 rounded-full bg-primary/70"
              />
              <span className="eyebrow font-semibold">
                {t("About Us & Contact", "आमच्याबद्दल आणि संपर्क")}
              </span>
            </div>

            <h2
              id="about-contact-heading"
              className={`mt-3 text-balance text-[1.75rem] font-semibold leading-[1.12] tracking-[-0.025em] text-foreground sm:mt-3.5 sm:text-[2.375rem] lg:text-[3rem] ${
                isMarathi ? "" : "sm:max-w-[18ch]"
              }`}
            >
              {isMarathi ? (
                <>
                  चला, एकत्र काहीतरी <span className="text-primary">उत्तम</span> घडवूया
                  <span className="text-accent">.</span>
                </>
              ) : (
                <>
                  Let&apos;s build something <span className="text-primary">great</span> together
                  <span className="text-accent">.</span>
                </>
              )}
            </h2>
          </div>

          <p className="max-w-[44ch] text-[0.9375rem] font-normal leading-[1.65] text-muted-foreground sm:text-base lg:justify-self-end lg:pb-1">
            {t(
              "Your creative partner for building a stronger brand, reaching the right audience and creating a better digital presence.",
              "मजबूत ब्रँड उभारण्यासाठी, योग्य प्रेक्षकांपर्यंत पोहोचण्यासाठी आणि प्रभावी डिजिटल ओळख निर्माण करण्यासाठी तुमचा विश्वासू भागीदार.",
            )}
          </p>
        </div>

        {/* Master unified two-column composition */}
        <div className="mt-8 grid items-stretch gap-5 sm:mt-10 sm:gap-6 lg:mt-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-7">
          {/* Left column: Dark agency storytelling + verified trust + direct contact */}
          <div
            id="about"
            className="scroll-mt-24 relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-white/10 bg-[#0C1629] p-5 text-white shadow-[0_18px_48px_-24px_rgba(12,22,41,0.55)] sm:rounded-[24px] sm:p-8 md:scroll-mt-28 lg:rounded-[28px] lg:p-10"
          >
            {/* Subtle restrained architectural sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(85%_55%_at_0%_0%,rgba(33,101,236,0.2)_0%,transparent_65%)]"
            />

            <div className="relative z-10">
              <p
                className={
                  isMarathi
                    ? "text-xs font-semibold text-[#8BB4FF]"
                    : "text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#8BB4FF]"
                }
              >
                {t("About Us", "आमच्याबद्दल")}
              </p>

              <h3 className="mt-3.5 text-[1.625rem] font-semibold leading-[1.2] tracking-[-0.02em] text-white sm:text-[1.875rem] lg:text-[2.125rem]">
                {t(
                  "More than an agency. Your growth partner.",
                  "केवळ एक एजन्सी नाही. तुमच्या वाढीचा भागीदार.",
                )}
              </h3>

              <p className="mt-4 text-[0.9375rem] leading-[1.68] text-[#C5CEDD] sm:text-base">
                {t(
                  "Multimedia Marketing is a Jalgaon-based creative and digital marketing agency helping businesses strengthen their online presence through website development, branding, social media content and digital campaigns.",
                  "मल्टिमीडिया मार्केटिंग ही जळगावमधील सर्जनशील आणि डिजिटल मार्केटिंग संस्था आहे, जी वेबसाइट निर्मिती, ब्रँडिंग, सोशल मीडिया कंटेंट आणि डिजिटल मोहिमांद्वारे व्यवसायांना ऑनलाइन वाढण्यास मदत करते.",
                )}
              </p>

              {/* Verified trust indicator */}
              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 border-y border-white/12 py-5">
                <div className="shrink-0">
                  <p className="text-3xl font-semibold leading-none tracking-[-0.03em] text-white tabular-nums sm:text-[2.25rem]">
                    200<span className="text-[#4F8BFF]">+</span>
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[#A9B7CF] sm:text-[0.8125rem]">
                    {t("Trusted brands", "विश्वास ठेवणारे ब्रँड्स")}
                  </p>
                </div>

                <div aria-hidden="true" className="hidden h-10 w-px bg-white/12 sm:block" />

                <p className="max-w-[28ch] text-sm leading-[1.55] text-[#C5CEDD]">
                  {t(
                    "Local Jalgaon market insight, responsive websites and creative campaigns handled under one roof.",
                    "जळगावच्या स्थानिक बाजाराची जाण, आधुनिक वेबसाइट्स आणि सर्जनशील मोहिमा एकाच छताखाली.",
                  )}
                </p>
              </div>
            </div>

            {/* Compact direct contact list */}
            <div className="relative z-10 mt-7">
              <p
                className={
                  isMarathi
                    ? "text-xs font-semibold text-[#A9B7CF]"
                    : "text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[#A9B7CF]"
                }
              >
                {t("Direct Contact", "थेट संपर्क")}
              </p>

              <ul className="mt-3.5 space-y-2">
                <li>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="group flex min-h-[54px] items-center gap-3 rounded-xl px-2 py-2.5 transition-colors duration-200 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#669DFF] sm:gap-3.5 sm:px-2.5"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/12 bg-white/[0.06] text-[#8BB4FF] transition-colors duration-200 group-hover:border-[#669DFF]/40 group-hover:bg-primary/20">
                      <Phone aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-[#9AA9C3]">
                        {t("Call Us", "आम्हाला कॉल करा")}
                      </span>
                      <span className="mt-0.5 block text-[0.9375rem] font-medium leading-snug text-white">
                        {CONTACT_INFO.phoneDisplay}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#8B9BB6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white motion-reduce:transform-none"
                    />
                  </a>
                </li>

                <li>
                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[54px] items-center gap-3 rounded-xl px-2 py-2.5 transition-colors duration-200 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#669DFF] sm:gap-3.5 sm:px-2.5"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/12 bg-white/[0.06] text-[#4ADE80] transition-colors duration-200 group-hover:border-[#4ADE80]/40 group-hover:bg-[#25D366]/15">
                      <MessageCircle
                        aria-hidden="true"
                        className="h-[18px] w-[18px]"
                        strokeWidth={1.8}
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-[#9AA9C3]">
                        {t("WhatsApp", "व्हॉट्सॲप")}
                      </span>
                      <span className="mt-0.5 block text-[0.9375rem] font-medium leading-snug text-white">
                        {t("Chat with us anytime", "आमच्याशी कधीही संवाद साधा")}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#8B9BB6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white motion-reduce:transform-none"
                    />
                  </a>
                </li>

                <li>
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="group flex min-h-[54px] items-center gap-3 rounded-xl px-2 py-2.5 transition-colors duration-200 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#669DFF] sm:gap-3.5 sm:px-2.5"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/12 bg-white/[0.06] text-[#FBBF24] transition-colors duration-200 group-hover:border-accent/40 group-hover:bg-accent/15">
                      <Mail aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-[#9AA9C3]">{t("Email", "ईमेल")}</span>
                      <span className="mt-0.5 block text-[0.75rem] font-medium leading-snug tracking-[-0.01em] text-white [overflow-wrap:anywhere] sm:text-[0.9375rem] sm:tracking-normal">
                        {CONTACT_INFO.email}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#8B9BB6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white motion-reduce:transform-none"
                    />
                  </a>
                </li>

                <li>
                  <a
                    href={CONTACT_INFO.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[54px] items-start gap-3 rounded-xl px-2 py-2.5 transition-colors duration-200 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#669DFF] sm:gap-3.5 sm:px-2.5"
                  >
                    <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/12 bg-white/[0.06] text-[#8BB4FF] transition-colors duration-200 group-hover:border-[#669DFF]/40 group-hover:bg-primary/20">
                      <MapPin aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-[#9AA9C3]">
                        {t("Our Studio", "आमचे कार्यालय")}
                      </span>
                      <span className="mt-0.5 block text-[0.9375rem] font-medium leading-[1.45] text-white [overflow-wrap:break-word]">
                        {t(CONTACT_INFO.addressEn, CONTACT_INFO.addressMr)}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-3 h-4 w-4 shrink-0 text-[#8B9BB6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white motion-reduce:transform-none"
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right column: Project enquiry form */}
          <div id="contact" className="scroll-mt-24 md:scroll-mt-28">
            <ProjectEnquiryForm />
          </div>
        </div>

        {/* Bottom: Studio location & Google Maps integration */}
        <div
          id="studio-location"
          className="scroll-mt-24 mt-5 overflow-hidden rounded-[22px] border border-border bg-card shadow-[0_1px_2px_rgba(16,24,40,0.04),0_12px_32px_-20px_rgba(16,24,40,0.09)] sm:mt-6 sm:rounded-[24px] md:scroll-mt-28 lg:mt-7 lg:rounded-[28px]"
        >
          <div className="flex flex-col gap-4 border-b border-border/80 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="flex min-w-0 items-start gap-3.5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] border border-primary/15 bg-[#EDF3FF] text-primary">
                <MapPin aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold leading-snug tracking-[-0.015em] text-foreground sm:text-xl">
                  {t("Visit our studio", "आमच्या स्टुडिओला भेट द्या")}
                  <span className="text-accent">.</span>
                </h3>
                <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                  {t(CONTACT_INFO.addressEn, CONTACT_INFO.addressMr)}
                </p>
              </div>
            </div>

            <a
              href={CONTACT_INFO.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-full border border-border bg-[#F8FAFC] px-5 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-primary/35 hover:bg-[#EDF3FF] hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span>{t("Open in Google Maps", "गूगल नकाशावर उघडा")}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
              />
            </a>
          </div>

          <div className="relative bg-muted">
            <iframe
              title={t(
                "Multimedia Marketing studio location on Google Maps",
                "गूगल नकाशावरील मल्टिमीडिया मार्केटिंग कार्यालयाचे ठिकाण",
              )}
              src={CONTACT_INFO.mapEmbed}
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="block h-[240px] w-full border-0 sm:h-[340px] lg:h-[380px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
