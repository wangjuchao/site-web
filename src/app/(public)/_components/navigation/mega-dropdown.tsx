"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import type { MegaMenuSection } from "@/lib/constants";

interface MegaDropdownProps {
  isOpen: boolean;
  sections: MegaMenuSection[];
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClose: () => void;
}

export function MegaDropdown({
  isOpen,
  sections,
  onMouseEnter,
  onMouseLeave,
  onClose,
}: MegaDropdownProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="absolute left-0 right-0 top-full z-50 bg-brand-black shadow-2xl"
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        >
          <div className="mx-auto max-w-6xl px-4 py-10">
            <div className="flex gap-12">
              {sections.map((section) => (
                <div key={section.title} className="flex-1">
                  <h4 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-3">
                    {section.title}
                  </h4>
                  <ul className="space-y-1.5">
                    {section.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          onClick={onClose}
                          className="group flex items-baseline gap-2 py-1.5 -mx-2 px-2 rounded-lg hover:bg-white/10 transition-colors"
                        >
                          <span className="text-sm text-white/90 group-hover:text-white transition-colors">
                            {link.label}
                          </span>
                          {link.tagline && (
                            <span className="text-xs text-white/30 group-hover:text-white/50 transition-colors hidden lg:inline">
                              {link.tagline}
                            </span>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Spacer column */}
              <div className="hidden xl:flex flex-1 items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-3 opacity-20">✨</div>
                  <p className="text-xs text-white/30">New arrivals every week</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
