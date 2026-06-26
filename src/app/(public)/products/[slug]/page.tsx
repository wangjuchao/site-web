import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Check } from "lucide-react";
import { FadeInUp } from "@/components/animations/fade-in-up";
import { formatCurrency } from "@/lib/utils";
import { CATEGORIES } from "@/lib/constants";
import type { Metadata } from "next";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
  });

  if (!product) return { title: "Not Found" };

  return {
    title: product.seoTitle || product.name,
    description: product.seoDesc || product.tagline || undefined,
  };
}

export default async function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
    },
  });

  if (!product || product.status !== "published") {
    notFound();
  }

  const category = CATEGORIES.find((c) => c.value === product.category);
  const categoryLabel = category?.label || product.category;

  // Parse specs if available (stored as JSON string)
  let specs: Record<string, string> = {};
  if (product.specs) {
    try {
      specs = JSON.parse(product.specs);
    } catch {
      // not valid JSON, ignore
    }
  }

  return (
    <>
      {/* Product Hero */}
      <section className="section-dark py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4">
          {/* Breadcrumb */}
          <FadeInUp>
            <div className="flex items-center gap-2 text-sm text-white/50 mb-8">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3 w-3" />
              <Link
                href={`/${product.category}`}
                className="hover:text-white transition-colors"
              >
                {categoryLabel}
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-white/80">{product.name}</span>
            </div>
          </FadeInUp>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <FadeInUp>
              <div className="aspect-square rounded-3xl bg-white/5 overflow-hidden">
                {product.images[0] ? (
                  <img
                    src={product.images[0].url}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-white/20">
                    <svg viewBox="0 0 24 24" className="h-24 w-24" fill="none" stroke="currentColor" strokeWidth="1">
                      <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
                      <path d="M3.27 6.96L12 12.01l8.73-5.05" />
                      <path d="M12 22.08V12" />
                    </svg>
                  </div>
                )}
              </div>
            </FadeInUp>

            {/* Info */}
            <FadeInUp delay={0.15}>
              <div>
                <p className="text-sm text-brand-blue font-medium mb-2">{categoryLabel}</p>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                  {product.name}
                </h1>
                {product.tagline && (
                  <p className="text-xl text-white/60 mb-6">{product.tagline}</p>
                )}
                {product.price && (
                  <p className="text-2xl font-semibold mb-8">
                    From {formatCurrency(product.price, product.currency)}
                  </p>
                )}
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/store"
                    className="inline-flex items-center gap-1 rounded-full bg-brand-blue px-6 py-2.5 text-sm font-medium text-white hover:bg-brand-blue-hover transition-colors"
                  >
                    Buy
                  </Link>
                  <Link
                    href={`/${product.category}`}
                    className="inline-flex items-center gap-1 rounded-full border border-white/30 px-6 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                  >
                    Explore {categoryLabel}
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Product Description */}
      {product.description && (
        <section className="section-light py-section">
          <FadeInUp>
            <div className="mx-auto max-w-4xl px-4">
              <div
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: product.description }}
              />
            </div>
          </FadeInUp>
        </section>
      )}

      {/* Specs */}
      {Object.keys(specs).length > 0 && (
        <section className="section-light py-section border-t border-brand-black/5">
          <FadeInUp>
            <div className="mx-auto max-w-4xl px-4">
              <h2 className="text-3xl font-bold text-center mb-10">Specifications</h2>
              <div className="rounded-3xl bg-white p-8 shadow-sm">
                <dl className="divide-y divide-brand-black/5">
                  {Object.entries(specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-4">
                      <dt className="text-sm text-brand-black/60 font-medium">{key}</dt>
                      <dd className="text-sm font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </FadeInUp>
        </section>
      )}

      {/* Features list */}
      <section className="section-light py-section border-t border-brand-black/5">
        <FadeInUp>
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="text-3xl font-bold mb-10">What&apos;s in the Box</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                `${product.name}`,
                "USB-C Charge Cable",
                "Documentation",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                    <Check className="h-4 w-4 text-green-600" />
                  </div>
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeInUp>
      </section>

      {/* CTA Section */}
      <section className="section-dark py-section">
        <FadeInUp>
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get your {product.name}
            </h2>
            <p className="text-white/60 mb-8">Free delivery and returns.</p>
            <Link
              href="/store"
              className="inline-flex items-center gap-1 rounded-full bg-brand-blue px-8 py-3 text-base font-medium text-white hover:bg-brand-blue-hover transition-colors"
            >
              Buy now
            </Link>
          </div>
        </FadeInUp>
      </section>
    </>
  );
}
