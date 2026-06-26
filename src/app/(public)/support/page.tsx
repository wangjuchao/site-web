import { HelpCircle, MessageCircle, Wrench } from "lucide-react";
import { FadeInUp } from "@/components/animations/fade-in-up";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with your products.",
};

const supportOptions = [
  {
    icon: HelpCircle,
    title: "Product Support",
    description: "Find manuals, specs, and troubleshooting guides.",
  },
  {
    icon: MessageCircle,
    title: "Contact Us",
    description: "Chat, call, or email our support team.",
  },
  {
    icon: Wrench,
    title: "Repairs & Service",
    description: "Schedule a repair or find a service center.",
  },
];

export default function SupportPage() {
  return (
    <>
      <section className="section-dark py-20 lg:py-28">
        <FadeInUp>
          <div className="mx-auto max-w-6xl px-4 text-center">
            <h1 className="text-hero md:text-hero-md mb-4">Support</h1>
            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto">
              We&apos;re here to help.
            </p>
          </div>
        </FadeInUp>
      </section>

      <section className="section-light py-section">
        <div className="mx-auto max-w-4xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {supportOptions.map((option, i) => {
              const Icon = option.icon;
              return (
                <FadeInUp key={option.title} delay={i * 0.1}>
                  <div className="rounded-3xl bg-white p-8 shadow-sm hover:shadow-md transition-shadow text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
                      <Icon className="h-7 w-7 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{option.title}</h3>
                    <p className="text-sm text-gray-500">{option.description}</p>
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
