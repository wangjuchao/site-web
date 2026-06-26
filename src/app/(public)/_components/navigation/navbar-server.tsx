import { prisma } from "@/lib/prisma";
import { MEGA_MENU } from "@/lib/constants";
import { Navbar } from "./navbar";

/**
 * Server component that fetches navigation data from the database.
 * If the database has navigation entries, it builds the mega menu from them.
 * Falls back to hardcoded constants if no nav data exists in the DB.
 */
export async function NavbarServer() {
  const dbNavItems = await prisma.navigation.findMany({
    where: { isVisible: true },
    orderBy: { sortOrder: "asc" },
    include: {
      sections: {
        orderBy: { sortOrder: "asc" },
        include: {
          links: {
            orderBy: { sortOrder: "asc" },
          },
        },
      },
    },
  });

  // If no nav items in DB, pass nothing → Navbar uses constants
  if (dbNavItems.length === 0) {
    return <Navbar />;
  }

  // Build NavItems array
  const navItems = dbNavItems.map((item) => ({
    label: item.label,
    href: item.href,
    hasDropdown: item.hasDropdown,
    sections: item.sections.map((s) => ({
      title: s.title,
      links: s.links.map((l) => ({
        label: l.label,
        href: l.href,
        tagline: l.tagline || undefined,
      })),
    })),
  }));

  // Build mega menu from DB data (for dropdown content)
  const dbMegaMenu: Record<string, { sections: { title: string; links: { label: string; href: string; tagline?: string }[] }[] }> = {};

  for (const item of dbNavItems) {
    if (item.hasDropdown && item.sections.length > 0) {
      dbMegaMenu[item.label] = {
        sections: item.sections.map((s) => ({
          title: s.title,
          links: s.links.map((l) => ({
            label: l.label,
            href: l.href,
            tagline: l.tagline || undefined,
          })),
        })),
      };
    }
  }

  // Merge with constants so hardcoded fallback dropdowns still work
  // if admin hasn't fully configured all nav items
  const mergedMegaMenu = { ...MEGA_MENU, ...dbMegaMenu };

  return <Navbar navItems={navItems} megaMenu={mergedMegaMenu} />;
}
