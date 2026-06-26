import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ChevronRight, ShoppingBag } from "lucide-react";
import { FadeInUp } from "@/components/animations/fade-in-up";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import { formatCurrency } from "@/lib/utils";
import type { Metadata } from "next";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Store",
  description: "Shop the latest products.",
};

export default async function StorePage() {
  const products = await prisma.product.findMany({
    where: { status: "published" },
    include: {
      images: { orderBy: { sortOrder: "asc" }, take: 1 },
    },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <>
      <section className="section-dark py-20 lg:py-28">
        <FadeInUp>
          <div className="mx-auto max-w-6xl px-4 text-center">
            <ShoppingBag className="h-12 w-12 mx-auto mb-6 text-white/30" />
            <h1 className="text-hero md:text-hero-md mb-4">Store</h1>
            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto">
              The best way to buy the products you love.
            </p>
          </div>
        </FadeInUp>
      </section>

      <section className="section-light py-section">
        <div className="mx-auto max-w-6xl px-4">
          {products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-2xl font-bold text-brand-black/30">No products available</p>
            </div>
          ) : (
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <StaggerItem key={product.id}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="group block rounded-3xl bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="aspect-[4/3] bg-gray-100 relative overflow-hidden">
                      {product.images[0] ? (
                        <img
                          src={product.images[0].url}
                          alt={product.name}
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-gray-300">
                          <ShoppingBag className="h-16 w-16" />
                        </div>
                      )}
                    </div>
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
                        View details <ChevronRight className="h-4 w-4" />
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
