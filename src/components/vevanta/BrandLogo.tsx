import { useT } from "@/lib/i18n";

export const BRAND_ASSETS = {
  logoMark: {
    src: "/assets/brand-logo-mark.png",
    width: 256,
    height: 256,
  },
  wordmark: {
    src: "/assets/brand-wordmark.png",
    width: 960,
    height: 224,
  },
} as const;

export type BrandLogoVariant = "header" | "drawer" | "footer";

const VARIANT_CLASSES: Record<
  BrandLogoVariant,
  {
    wrapper: string;
    mark: string;
    wordmark: string;
    loading: "eager" | "lazy";
  }
> = {
  header: {
    wrapper: "gap-2 sm:gap-2.5",
    mark: "h-[34px] w-[34px] sm:h-10 sm:w-10 lg:h-11 lg:w-11",
    wordmark: "w-[122px] sm:w-[144px] lg:w-[162px]",
    loading: "eager",
  },
  drawer: {
    wrapper: "gap-2 sm:gap-2.5",
    mark: "h-9 w-9 sm:h-10 sm:w-10",
    wordmark: "w-[130px] sm:w-[148px]",
    loading: "lazy",
  },
  footer: {
    wrapper: "gap-2.5 md:gap-3",
    mark: "h-[42px] w-[42px] md:h-[50px] md:w-[50px]",
    wordmark: "w-[152px] md:w-[184px]",
    loading: "lazy",
  },
};

export interface BrandLogoProps {
  variant?: BrandLogoVariant | undefined;
  className?: string | undefined;
  onClick?: (() => void) | undefined;
}

export function BrandWordmark({
  className = "w-[144px]",
  loading = "eager",
}: {
  className?: string;
  loading?: "eager" | "lazy";
}) {
  const t = useT();

  return (
    <img
      src={BRAND_ASSETS.wordmark.src}
      alt={t("Multimedia Marketing", "मल्टिमीडिया मार्केटिंग")}
      width={BRAND_ASSETS.wordmark.width}
      height={BRAND_ASSETS.wordmark.height}
      loading={loading}
      decoding="async"
      draggable={false}
      className={`block h-auto shrink-0 select-none object-contain ${className}`}
    />
  );
}

export function BrandLogo({ variant = "header", className = "", onClick }: BrandLogoProps) {
  const t = useT();
  const styles = VARIANT_CLASSES[variant];

  return (
    <a
      href="/"
      onClick={onClick}
      aria-label={t("Multimedia Marketing home", "मल्टिमीडिया मार्केटिंग मुख्यपृष्ठ")}
      className={`inline-flex shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 ${styles.wrapper} ${className}`}
    >
      <img
        src={BRAND_ASSETS.logoMark.src}
        alt=""
        aria-hidden="true"
        width={BRAND_ASSETS.logoMark.width}
        height={BRAND_ASSETS.logoMark.height}
        loading={styles.loading}
        decoding="async"
        draggable={false}
        className={`block shrink-0 select-none object-contain ${styles.mark}`}
      />
      <BrandWordmark className={styles.wordmark} loading={styles.loading} />
    </a>
  );
}
