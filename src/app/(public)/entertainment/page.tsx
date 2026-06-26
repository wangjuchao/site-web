import { Music, Film, Tv } from "lucide-react";
import { FadeInUp } from "@/components/animations/fade-in-up";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Entertainment",
  description: "Music, movies, shows, and more.",
};

const services = [
  {
    icon: Music,
    title: "Music Streaming",
    description: "100 million songs. Ad-free. Spatial Audio.",
    link: "#",
  },
  {
    icon: Film,
    title: "TV & Movies",
    description: "Original shows and movies from the world's best storytellers.",
    link: "#",
  },
  {
    icon: Tv,
    title: "Gaming",
    description: "200+ incredible games. No ads. No in-app purchases.",
    link: "#",
  },
];

export default function EntertainmentPage() {
  return (
    <>
      <section className="section-dark py-20 lg:py-28">
        <FadeInUp>
          <div className="mx-auto max-w-6xl px-4 text-center">
            <h1 className="text-hero md:text-hero-md mb-4">Entertainment</h1>
            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto">
              Music, movies, shows, and games. All in one place.
            </p>
          </div>
        </FadeInUp>
      </section>

      <section className="section-light py-section">
        <div className="mx-auto max-w-4xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <FadeInUp key={service.title} delay={i * 0.1}>
                  <div className="rounded-3xl bg-white p-8 shadow-sm hover:shadow-md transition-shadow text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100">
                      <Icon className="h-7 w-7 text-gray-500" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                    <p className="text-sm text-gray-500">{service.description}</p>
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
