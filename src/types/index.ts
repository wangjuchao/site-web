export interface HeroBanner {
  id: string;
  title: string;
  subtitle: string | null;
  ctaText: string | null;
  ctaLink: string | null;
  ctaSecondaryText: string | null;
  ctaSecondaryLink: string | null;
  imageUrl: string;
  imageUrlMobile: string | null;
  videoUrl: string | null;
  theme: "dark" | "light";
  sortOrder: number;
  status: "draft" | "published";
  createdAt: Date;
  updatedAt: Date;
}

export interface PromoCard {
  id: string;
  title: string;
  subtitle: string | null;
  imageUrl: string;
  link: string | null;
  theme: "dark" | "light";
  size: "small" | "large";
  sortOrder: number;
  status: "draft" | "published";
  createdAt: Date;
  updatedAt: Date;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  tagline: string | null;
  description: string;
  category: string;
  price: number | null;
  currency: string;
  status: "draft" | "published" | "archived";
  featured: boolean;
  sortOrder: number;
  specs: string | null;
  seoTitle: string | null;
  seoDesc: string | null;
  createdAt: Date;
  updatedAt: Date;
  images: ProductImage[];
}

export interface ProductImage {
  id: string;
  productId: string;
  url: string;
  alt: string | null;
  sortOrder: number;
  type: "hero" | "gallery" | "thumbnail";
}

export interface MediaItem {
  id: string;
  filename: string;
  url: string;
  mimeType: string;
  size: number;
  alt: string | null;
  createdAt: Date;
}

export type ProductFormData = {
  name: string;
  slug: string;
  tagline?: string;
  description: string;
  category: string;
  price?: number;
  featured: boolean;
  status: "draft" | "published" | "archived";
  seoTitle?: string;
  seoDesc?: string;
};

export type HeroBannerFormData = {
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  ctaSecondaryText?: string;
  ctaSecondaryLink?: string;
  imageUrl: string;
  imageUrlMobile?: string;
  theme: "dark" | "light";
  sortOrder: number;
  status: "draft" | "published";
};

export type PromoCardFormData = {
  title: string;
  subtitle?: string;
  imageUrl: string;
  link?: string;
  theme: "dark" | "light";
  size: "small" | "large";
  sortOrder: number;
  status: "draft" | "published";
};
