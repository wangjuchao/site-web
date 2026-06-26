import { Tv, Home, Wifi } from "lucide-react";
import { FadeInUp } from "@/components/animations/fade-in-up";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Smart Home",
  description: "Transform your home experience.",
};

const products = [
  {
    icon: Tv,
    title: "Smart TV Box",
    description: "The ultimate cinematic experience with 4K HDR and Dolby Atmos.",
  },
  {
    icon: Home,
    title: "Smart Speaker",
    description: "Room-filling sound. Intelligent assistant. Smart home hub.",
  },
  {
    icon: Wifi,
    title: "Smart Home Accessories",
    description: "Control your entire smart home from one app.",
  },
];

export default function SmartHomePage() {
  return (
    <>
      <section className="section-dark py-20 lg:py-28">
        <FadeInUp>
          <div className="mx-auto max-w-6xl px-4 text-center">
            <h1 className="text-hero md:text-hero-md mb-4">Smart Home</h1>
            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto">
              Transform your home experience.
            </p>
          </div>
        </FadeInUp>
      </section>

      <section className="section-light py-section">
        <div className="mx-auto max-w-4xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map((item, i) => {
              const Icon = item.icon;
              return (
                <FadeInUp key={item.title} delay={i * 0.1}>
                  <div className="rounded-3xl bg-white p-8 shadow-sm hover:shadow-md transition-shadow text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100">
                      <Icon className="h-7 w-7 text-gray-500" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.description}</p>
                  </div>
                </FadeInUp>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
