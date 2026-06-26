import { FadeInUp } from "@/components/animations/fade-in-up";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about us.",
};



export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-dark py-20 lg:py-28">
        <FadeInUp>
          <div className="mx-auto max-w-6xl px-4 text-center">
            <h1 className="text-hero md:text-hero-md mb-4">About Us</h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              这是通过创建文件夹和 page.tsx 添加的新页面。
            </p>
          </div>
        </FadeInUp>
      </section>

      {/* Content */}
      <section className="section-light py-section">
        <FadeInUp>
          <div className="mx-auto max-w-3xl px-4">
            <h2 className="text-3xl font-bold mb-4">添加新页面的方式</h2>
            <div className="space-y-4 text-brand-black/70">
              <p>创建文件夹 → 编写 page.tsx → 自动拥有路由。</p>
              <p>无需配置路由表，Next.js 文件系统即路由。</p>
            </div>
          </div>
        </FadeInUp>
      </section>
    </>
  );
}
