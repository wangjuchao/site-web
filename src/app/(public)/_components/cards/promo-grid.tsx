import { PromoCard } from "./promo-card";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import type { PromoCard as PromoCardType } from "@/types";

interface PromoGridProps {
  cards: PromoCardType[];
}

export function PromoGrid({ cards }: PromoGridProps) {
  if (!cards.length) return null;

  return (
    <section className="section-light py-section">
      <div className="mx-auto max-w-6xl px-4">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cards.map((card) => (
            <StaggerItem key={card.id}>
              <PromoCard card={card} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
