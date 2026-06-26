import { prisma } from "@/lib/prisma";
import { HeroSection } from "./_components/hero/hero-section";
import { PromoGrid } from "./_components/cards/promo-grid";
import { FadeInUp } from "@/components/animations/fade-in-up";

export const revalidate = 60;

export default async function HomePage() {
  const banners = await prisma.heroBanner.findMany({
    where: { status: "published" },
    orderBy: { sortOrder: "asc" },
  });

  const cards = await prisma.promoCard.findMany({
    where: { status: "published" },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <>
      {/* Hero Banner Section */}
      {banners.length > 0 && (
        <div className="snap-y snap-mandatory">
          {banners.map((banner, index) => (
            <div key={banner.id} className="snap-start">
              <HeroSection
                banner={{
                  ...banner,
                  theme: banner.theme as "dark" | "light",
                  status: banner.status as "draft" | "published",
                }}
                isActive={index === 0}
              />
            </div>
          ))}
        </div>
      )}

      {/* No banners - show placeholder */}
      {banners.length === 0 && (
        <section className="section-dark flex h-[85vh] min-h-[600px] items-center justify-center">
          <FadeInUp>
            <div className="text-center">
              <h1 className="text-hero md:text-hero-md mb-4">
                Welcome to SiteName
              </h1>
              <p className="text-tagline md:text-2xl opacity-80">
                A modern website template. Ready for your content.
              </p>
            </div>
          </FadeInUp>
        </section>
      )}

      {/* Promo Cards Grid */}
      {cards.length > 0 && <PromoGrid cards={cards as Parameters<typeof PromoGrid>[0]["cards"]} />}

      {/* No cards - show placeholder */}
      {cards.length === 0 && (
        <section className="section-light py-section-lg">
          <FadeInUp>
            <div className="mx-auto max-w-6xl px-4 text-center">
              <h2 className="text-headline mb-4">Featured Products</h2>
              <p className="text-lg text-brand-black/60">
                Products will appear here once published by the admin.
              </p>
            </div>
          </FadeInUp>
        </section>
      )}
    </>
  );
}
