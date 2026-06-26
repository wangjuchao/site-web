import { cn } from "@/lib/utils";
import { CTAButton } from "../shared/cta-button";
import type { HeroBanner } from "@/types";

interface HeroSectionProps {
  banner: HeroBanner;
  isActive?: boolean;
}

export function HeroSection({ banner, isActive = true }: HeroSectionProps) {
  const isDark = banner.theme === "dark";

  return (
    <section
      className={cn(
        "relative flex h-[85vh] min-h-[600px] w-full flex-col items-center justify-end overflow-hidden",
        isDark ? "section-dark" : "section-light"
      )}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${banner.imageUrl})` }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-3 pb-20 text-center px-4">
        <h1 className="text-hero md:text-hero-md max-w-3xl">{banner.title}</h1>
        {banner.subtitle && (
          <p className="text-tagline md:text-2xl max-w-2xl opacity-90">
            {banner.subtitle}
          </p>
        )}
        <div className="flex items-center gap-6 mt-4">
          {banner.ctaText && banner.ctaLink && (
            <CTAButton
              label={banner.ctaText}
              href={banner.ctaLink}
              variant="primary"
              theme={banner.theme}
            />
          )}
          {banner.ctaSecondaryText && banner.ctaSecondaryLink && (
            <CTAButton
              label={banner.ctaSecondaryText}
              href={banner.ctaSecondaryLink}
              variant="outline"
              theme={banner.theme}
            />
          )}
        </div>
      </div>
    </section>
  );
}
