import Link from "next/link";
import { FOOTER_COLUMNS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-brand-light text-brand-black/70">
      <div className="mx-auto max-w-6xl px-4 py-16">
        {/* Footnote */}
        <p className="text-xs mb-8 leading-relaxed">
          * Pricing and availability are subject to change. Terms and conditions apply.
        </p>

        <div className="border-t border-brand-black/10 pt-8">
          {/* Sitemap Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="text-xs font-semibold text-brand-black mb-3">
                  {column.title}
                </h3>
                <ul className="space-y-2">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-xs hover:text-brand-black hover:underline transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-brand-black/10 pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="text-xs">
              Copyright &copy; {new Date().getFullYear()} SiteName. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="#" className="text-xs hover:text-brand-black hover:underline transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-xs hover:text-brand-black hover:underline transition-colors">
                Terms of Use
              </Link>
              <Link href="#" className="text-xs hover:text-brand-black hover:underline transition-colors">
                Sales and Refunds
              </Link>
              <Link href="#" className="text-xs hover:text-brand-black hover:underline transition-colors">
                Legal
              </Link>
              <Link href="#" className="text-xs hover:text-brand-black hover:underline transition-colors">
                Site Map
              </Link>
            </div>
            <Link href="#" className="text-xs hover:text-brand-black hover:underline transition-colors">
              United States
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
