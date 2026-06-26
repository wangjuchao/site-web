import Link from "next/link";
import { cn } from "@/lib/utils";
import { CTAButton } from "../shared/cta-button";
import type { PromoCard as PromoCardType } from "@/types";

interface PromoCardProps {
  card: PromoCardType;
}

export function PromoCard({ card }: PromoCardProps) {
  const isDark = card.theme === "dark";
  const isLarge = card.size === "large";

  return (
    <Link
      href={card.link || "#"}
      className={cn(
        "group relative flex flex-col items-center justify-end overflow-hidden rounded-3xl p-8 min-h-[500px]",
        "transition-all duration-300 hover:scale-[1.02]",
        isDark ? "section-dark" : "section-light",
        isLarge ? "md:col-span-2" : ""
      )}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-105"
        style={{ backgroundImage: `url(${card.imageUrl})` }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-2 text-center mt-auto">
        <h2 className="text-3xl md:text-4xl font-bold">{card.title}</h2>
        {card.subtitle && (
          <p className="text-lg opacity-80">{card.subtitle}</p>
        )}
        <div className="mt-3">
          <CTAButton label="Learn more" variant="link" theme={card.theme} />
        </div>
      </div>
    </Link>
  );
}
