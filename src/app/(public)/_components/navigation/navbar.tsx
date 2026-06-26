"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ShoppingBag, Menu, X, ChevronRight } from "lucide-react";
import {
  NAV_ITEMS as DEFAULT_NAV_ITEMS,
  MEGA_MENU as DEFAULT_MEGA_MENU,
} from "@/lib/constants";
import type { MegaMenuSection } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { MegaDropdown } from "./mega-dropdown";

const CLOSE_DELAY = 250;

interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
  sections?: { title: string; links: { label: string; href: string; tagline?: string }[] }[];
}

interface NavbarProps {
  navItems?: NavItem[];
  megaMenu?: Record<string, { sections: MegaMenuSection[] }>;
}

export function Navbar({ navItems, megaMenu }: NavbarProps) {
  const items = navItems && navItems.length > 0 ? navItems : DEFAULT_NAV_ITEMS;
  const menuData = megaMenu && Object.keys(megaMenu).length > 0 ? megaMenu : DEFAULT_MEGA_MENU;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();

  // Cancel any pending close
  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  // Schedule a close after delay
  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => {
      setActiveDropdown(null);
    }, CLOSE_DELAY);
  }, [cancelClose]);

  // Immediately close (used when clicking links)
  const closeNow = useCallback(() => {
    cancelClose();
    setActiveDropdown(null);
  }, [cancelClose]);

  // Open a dropdown immediately
  const openDropdown = useCallback(
    (label: string) => {
      cancelClose();
      if (menuData[label]) {
        setActiveDropdown(label);
      }
    },
    [cancelClose]
  );

  // Switch dropdown instantly when hovering another nav item
  const switchDropdown = useCallback(
    (label: string) => {
      cancelClose();
      if (menuData[label]) {
        setActiveDropdown(label);
      } else {
        setActiveDropdown(null);
      }
    },
    [cancelClose]
  );

  function handleSearch(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      const q = (e.target as HTMLInputElement).value.trim();
      if (q) {
        setSearchOpen(false);
        router.push(`/search?q=${encodeURIComponent(q)}`);
      }
    }
  }

  const megaData = activeDropdown ? menuData[activeDropdown] : null;

  return (
    <>
      <nav className="sticky top-0 z-50 bg-brand-black">
        <div className="mx-auto flex h-12 max-w-6xl items-center justify-between px-4">
          {/* Logo */}
          <Link
            href="/"
            className="text-white/90 hover:text-white transition-colors flex-shrink-0 mr-6"
            aria-label="Home"
            onMouseEnter={closeNow}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
              <rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="12" cy="12" r="4" fill="currentColor" />
            </svg>
          </Link>

          {/* Desktop Nav Links — the entire row is a hover zone */}
          <div
            className="hidden md:flex items-center gap-0"
            onMouseLeave={scheduleClose}
          >
            {items.map((item) => {
              const hasDropdown = !!menuData[item.label];
              const isActive = activeDropdown === item.label;
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => switchDropdown(item.label)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "px-2 py-1 text-[13px] leading-none rounded transition-colors",
                      isActive
                        ? "text-white"
                        : "text-white/75 hover:text-white"
                    )}
                    onClick={closeNow}
                  >
                    {item.label}
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-3 flex-shrink-0 ml-auto">
            <button
              onClick={() => {
                setSearchOpen(!searchOpen);
                closeNow();
              }}
              className="text-white/75 hover:text-white transition-colors p-1"
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </button>
            <Link
              href="/store"
              className="text-white/75 hover:text-white transition-colors p-1 hidden md:block"
              aria-label="Shopping Bag"
              onMouseEnter={closeNow}
            >
              <ShoppingBag className="h-4 w-4" />
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white/75 hover:text-white transition-colors p-1 md:hidden"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mega Dropdown */}
        {megaData && (
          <MegaDropdown
            isOpen={true}
            sections={megaData.sections}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            onClose={closeNow}
          />
        )}

        {/* Search Overlay */}
        <div
          className={cn(
            "absolute left-0 right-0 top-full bg-brand-black border-t border-white/10 transition-all duration-300 overflow-hidden",
            searchOpen ? "h-14 opacity-100" : "h-0 opacity-0 border-0"
          )}
        >
          <div className="mx-auto flex max-w-6xl items-center h-full px-4">
            <Search className="h-4 w-4 text-white/40 mr-3 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent text-white placeholder:text-white/40 outline-none flex-1 text-sm"
              autoFocus={searchOpen}
              onKeyDown={handleSearch}
            />
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 top-12 z-40 bg-brand-black transform transition-transform duration-300 md:hidden",
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col p-6 gap-1 overflow-y-auto h-full">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-lg text-white/80 hover:text-white transition-colors py-3 border-b border-white/10"
            >
              {item.label}
              <ChevronRight className="h-4 w-4 text-white/30" />
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
