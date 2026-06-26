import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FadeInUp } from "@/components/animations/fade-in-up";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import { CATEGORIES } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import type { Metadata } from "next";

export const revalidate = 60;

// Map URL paths to category database values
const CATEGORY_MAP: Record<string, string> = {
  phones: "phones",
  computers: "computers",
  tablets: "tablets",
  wearables: "wearables",
  audio: "audio",
  "smart-home": "smart-home",
  accessories: "accessories",
};

export async function generateStaticParams() {
  return Object.keys(CATEGORY_MAP).map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: { category: string };
}): Promise<Metadata> {
  const categoryKey = CATEGORY_MAP[params.category];
  if (!categoryKey) return { title: "Not Found" };

  const cat = CATEGORIES.find((c) => c.value === categoryKey);
  return {
    title: cat?.label || params.category,
    description: `Explore the latest ${cat?.label || params.category} products.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: { category: string };
}) {
  const categoryKey = CATEGORY_MAP[params.category];

  if (!categoryKey) {
    notFound();
  }

  const cat = CATEGORIES.find((c) => c.value === categoryKey);
  const categoryLabel = cat?.label || params.category;

  const products = await prisma.product.findMany({
    where: {
      category: categoryKey,
      status: "published",
    },
    include: {
      images: { orderBy: { sortOrder: "asc" }, take: 1 },
    },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <>
      {/* Hero Section */}
      <section className="section-dark py-20 lg:py-28">
        <FadeInUp>
          <div className="mx-auto max-w-6xl px-4 text-center">
            <h1 className="text-hero md:text-hero-md mb-4">{categoryLabel}</h1>
            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto">
              Discover the latest {categoryLabel.toLowerCase()} innovations.
            </p>
          </div>
        </FadeInUp>
      </section>

      {/* Products Grid */}
      <section className="section-light py-section">
        <div className="mx-auto max-w-6xl px-4">
          {products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-2xl font-bold text-brand-black/30 mb-2">
                Coming Soon
              </p>
              <p className="text-brand-black/50">
                {categoryLabel} products will appear here.
              </p>
            </div>
          ) : (
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <StaggerItem key={product.id}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="group block rounded-3xl bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    {/* Image */}
                    <div className="aspect-[4/3] bg-gray-100 relative overflow-hidden">
                      {product.images[0] ? (
                        <img
                          src={product.images[0].url}
                          alt={product.name}
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-gray-300">
                          <svg viewBox="0 0 24 24" className="h-16 w-16" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
                            <path d="M3.27 6.96L12 12.01l8.73-5.05" />
                            <path d="M12 22.08V12" />
                          </svg>
                        </div>
                      )}
                    </div>
                    {/* Info */}
                    <div className="p-6">
                      <h3 className="text-lg font-semibold mb-1">{product.name}</h3>
                      {product.tagline && (
                        <p className="text-sm text-brand-black/60 mb-3">{product.tagline}</p>
                      )}
                      {product.price && (
                        <p className="text-sm font-medium">
                          From {formatCurrency(product.price)}
                        </p>
                      )}
                      <span className="inline-flex items-center gap-1 text-sm text-brand-blue mt-3 group-hover:underline">
                        Learn more <ChevronRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          )}
        </div>
      </section>
    </>
  );
}
