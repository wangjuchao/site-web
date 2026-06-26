"use client";

import { useEffect, useState } from "react";
import { Package, Image, Grid3x3, Eye } from "lucide-react";

interface Stats {
  products: number;
  publishedProducts: number;
  banners: number;
  publishedBanners: number;
  cards: number;
  publishedCards: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [prodRes, bannerRes, cardRes] = await Promise.all([
          fetch("/api/products"),
          fetch("/api/banners"),
          fetch("/api/cards"),
        ]);

        const products = await prodRes.json();
        const banners = await bannerRes.json();
        const cards = await cardRes.json();

        setStats({
          products: products.length,
          publishedProducts: products.filter((p: { status: string }) => p.status === "published").length,
          banners: banners.length,
          publishedBanners: banners.filter((b: { status: string }) => b.status === "published").length,
          cards: cards.length,
          publishedCards: cards.filter((c: { status: string }) => c.status === "published").length,
        });
      } catch (err) {
        console.error("Failed to fetch stats", err);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  const statCards = [
    {
      label: "Total Products",
      value: stats?.products ?? "-",
      sub: `${stats?.publishedProducts ?? 0} published`,
      icon: Package,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Hero Banners",
      value: stats?.banners ?? "-",
      sub: `${stats?.publishedBanners ?? 0} published`,
      icon: Image,
      color: "bg-purple-50 text-purple-600",
    },
    {
      label: "Promo Cards",
      value: stats?.cards ?? "-",
      sub: `${stats?.publishedCards ?? 0} published`,
      icon: Grid3x3,
      color: "bg-green-50 text-green-600",
    },
    {
      label: "Site Visitors",
      value: "—",
      sub: "View on analytics",
      icon: Eye,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="rounded-xl border bg-white p-6 animate-pulse">
              <div className="h-4 w-20 bg-gray-200 rounded mb-4" />
              <div className="h-8 w-12 bg-gray-200 rounded mb-2" />
              <div className="h-3 w-24 bg-gray-200 rounded" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.label} className="rounded-xl border bg-white p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-500">{card.label}</span>
                  <div className={`p-2 rounded-lg ${card.color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <div className="text-2xl font-bold">{card.value}</div>
                <div className="text-xs text-gray-400 mt-1">{card.sub}</div>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-8 rounded-xl border bg-white p-6">
        <h2 className="text-lg font-semibold mb-2">Getting Started</h2>
        <p className="text-gray-500 text-sm">
          Use the sidebar to manage products, banners, navigation, and content.
          All changes appear on the public site after publishing.
        </p>
      </div>
    </div>
  );
}
