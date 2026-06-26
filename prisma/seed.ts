import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // ====== CLEAR ALL DATA ======
  await prisma.navLink.deleteMany();
  await prisma.navSection.deleteMany();
  await prisma.navigation.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.promoCard.deleteMany();
  await prisma.heroBanner.deleteMany();
  await prisma.media.deleteMany();
  console.log("Cleared all existing data");

  // ====== ADMIN USER ======
  const hashedPassword = await bcrypt.hash("admin123", 12);
  await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      email: "admin@example.com",
      password: hashedPassword,
      name: "Admin",
      role: "admin",
    },
  });
  console.log("Admin user: admin@example.com / admin123");

  // ====== HERO BANNERS ======
  await prisma.heroBanner.createMany({
    data: [
      {
        title: "Discover the Future",
        subtitle: "Innovation meets design. Experience the next generation.",
        ctaText: "Learn more",
        ctaLink: "/phones",
        ctaSecondaryText: "Shop",
        ctaSecondaryLink: "/store",
        imageUrl:
          "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200&q=80",
        theme: "dark",
        sortOrder: 0,
        status: "published",
      },
      {
        title: "Work Smarter",
        subtitle: "Powerful tools for professionals and creators.",
        ctaText: "Learn more",
        ctaLink: "/computers",
        ctaSecondaryText: "Shop",
        ctaSecondaryLink: "/store",
        imageUrl:
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80",
        theme: "light",
        sortOrder: 1,
        status: "published",
      },
      {
        title: "Stay Connected",
        subtitle: "Seamless experiences across all your devices.",
        ctaText: "Learn more",
        ctaLink: "/tablets",
        imageUrl:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
        theme: "dark",
        sortOrder: 2,
        status: "published",
      },
    ],
  });
  console.log("Created 3 hero banners");

  // ====== PROMO CARDS ======
  await prisma.promoCard.createMany({
    data: [
      {
        title: "Fitness Watch",
        subtitle: "Track your health. Own your day.",
        imageUrl:
          "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80",
        link: "/wearables",
        theme: "dark",
        size: "large",
        sortOrder: 0,
        status: "published",
      },
      {
        title: "Wireless Earbuds",
        subtitle: "Immersive sound. All day long.",
        imageUrl:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
        link: "/audio",
        theme: "dark",
        size: "small",
        sortOrder: 1,
        status: "published",
      },
      {
        title: "Desktop Workstation",
        subtitle: "Engineered for performance.",
        imageUrl:
          "https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=800&q=80",
        link: "/computers",
        theme: "dark",
        size: "small",
        sortOrder: 2,
        status: "published",
      },
      {
        title: "Smart Home Hub",
        subtitle: "Control your entire home from one place.",
        imageUrl:
          "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&q=80",
        link: "/smart-home",
        theme: "dark",
        size: "large",
        sortOrder: 3,
        status: "published",
      },
    ],
  });
  console.log("Created 4 promo cards");

  // ====== NAVIGATION ======
  const navData = [
    {
      label: "Store", href: "/store", sortOrder: 0, hasDropdown: false,
      sections: [] as { title: string; links: { label: string; href: string; tagline?: string }[] }[],
    },
    {
      label: "Phones", href: "/phones", sortOrder: 1, hasDropdown: true,
      sections: [
        {
          title: "Explore Phones",
          links: [
            { label: "Phone Pro", href: "/phones", tagline: "The ultimate phone" },
            { label: "Phone", href: "/phones", tagline: "A powerhouse" },
            { label: "Phone Lite", href: "/phones", tagline: "Light on price" },
          ],
        },
        {
          title: "More from Phones",
          links: [
            { label: "Compare Phones", href: "/phones" },
            { label: "Accessories", href: "/accessories" },
          ],
        },
      ],
    },
    {
      label: "Computers", href: "/computers", sortOrder: 2, hasDropdown: true,
      sections: [
        {
          title: "Explore Computers",
          links: [
            { label: "Laptop Air", href: "/computers", tagline: "Thin and light" },
            { label: "Laptop Pro", href: "/computers", tagline: "For professionals" },
            { label: "Desktop", href: "/computers", tagline: "Power and performance" },
            { label: "Mini PC", href: "/computers", tagline: "Compact powerhouse" },
          ],
        },
        {
          title: "More from Computers",
          links: [
            { label: "Compare Computers", href: "/computers" },
            { label: "Accessories", href: "/accessories" },
          ],
        },
      ],
    },
    {
      label: "Tablets", href: "/tablets", sortOrder: 3, hasDropdown: true,
      sections: [
        {
          title: "Explore Tablets",
          links: [
            { label: "Tablet Pro", href: "/tablets", tagline: "Next-gen performance" },
            { label: "Tablet Air", href: "/tablets", tagline: "Versatile and powerful" },
            { label: "Tablet", href: "/tablets", tagline: "Everyday essential" },
            { label: "Tablet Mini", href: "/tablets", tagline: "Pocket-sized" },
          ],
        },
        {
          title: "More from Tablets",
          links: [
            { label: "Compare Tablets", href: "/tablets" },
            { label: "Accessories", href: "/accessories" },
          ],
        },
      ],
    },
    {
      label: "Wearables", href: "/wearables", sortOrder: 4, hasDropdown: true,
      sections: [
        {
          title: "Explore Wearables",
          links: [
            { label: "Watch Ultra", href: "/wearables", tagline: "Ultimate sports watch" },
            { label: "Watch Series", href: "/wearables", tagline: "Thinstant classic" },
            { label: "Watch SE", href: "/wearables", tagline: "Features. Light on price" },
          ],
        },
        {
          title: "More from Wearables",
          links: [
            { label: "Compare Watches", href: "/wearables" },
            { label: "Watch Bands", href: "/accessories" },
          ],
        },
      ],
    },
    {
      label: "Audio", href: "/audio", sortOrder: 5, hasDropdown: true,
      sections: [
        {
          title: "Explore Audio",
          links: [
            { label: "Earbuds Pro", href: "/audio", tagline: "Adaptive sound" },
            { label: "Earbuds", href: "/audio", tagline: "Everyday listening" },
            { label: "Headphones Max", href: "/audio", tagline: "Over-ear excellence" },
          ],
        },
        {
          title: "More from Audio",
          links: [
            { label: "Compare Audio", href: "/audio" },
            { label: "Accessories", href: "/accessories" },
          ],
        },
      ],
    },
    {
      label: "Smart Home", href: "/smart-home", sortOrder: 6, hasDropdown: true,
      sections: [
        {
          title: "Explore Smart Home",
          links: [
            { label: "Smart TV Box", href: "/smart-home", tagline: "Cinematic experience" },
            { label: "Smart Speaker", href: "/smart-home", tagline: "Room-filling sound" },
            { label: "Smart Speaker Mini", href: "/smart-home", tagline: "Compact sound" },
          ],
        },
        {
          title: "More from Home",
          links: [
            { label: "Entertainment", href: "/entertainment" },
            { label: "Smart Home Kit", href: "/smart-home" },
            { label: "Accessories", href: "/accessories" },
          ],
        },
      ],
    },
    {
      label: "Accessories", href: "/accessories", sortOrder: 7, hasDropdown: true,
      sections: [
        {
          title: "Shop Accessories",
          links: [
            { label: "Phone Accessories", href: "/accessories" },
            { label: "Computer Accessories", href: "/accessories" },
            { label: "Tablet Accessories", href: "/accessories" },
            { label: "Watch Bands", href: "/accessories" },
            { label: "Cases & Protection", href: "/accessories" },
            { label: "Cables & Chargers", href: "/accessories" },
          ],
        },
      ],
    },
    {
      label: "About", href: "/about", sortOrder: 8, hasDropdown: false, sections: [],
    },
    {
      label: "Support", href: "/support", sortOrder: 9, hasDropdown: false, sections: [],
    },
  ];

  for (const nav of navData) {
    await prisma.navigation.create({
      data: {
        label: nav.label,
        href: nav.href,
        sortOrder: nav.sortOrder,
        isVisible: true,
        hasDropdown: nav.hasDropdown,
        sections: {
          create: nav.sections.map((s) => ({
            title: s.title,
            links: {
              create: s.links.map((l) => ({
                label: l.label,
                href: l.href,
                tagline: l.tagline || null,
              })),
            },
          })),
        },
      },
    });
  }
  console.log(`Created ${navData.length} navigation items`);

  // ====== PRODUCTS ======
  await prisma.product.create({
    data: {
      name: "Phone Pro X",
      slug: "phone-pro-x",
      tagline: "The ultimate smartphone experience.",
      description: `<h2>Phone Pro X</h2><p>The most powerful phone ever. Featuring the next-gen chip, an incredible camera system, and a stunning display.</p><ul><li>6.7-inch Super Retina display</li><li>48MP Fusion camera system</li><li>All-day battery life</li><li>5G connectivity</li></ul>`,
      category: "phones",
      price: 999,
      featured: true,
      status: "published",
      sortOrder: 0,
    },
  });

  await prisma.product.create({
    data: {
      name: 'Laptop Air 15"',
      slug: "laptop-air-15",
      tagline: "Impressively big. Impossibly thin.",
      description: `<h2>Laptop Air 15"</h2><p>The 15-inch laptop makes room for more of what you love. With a spacious display and powerful chip.</p><ul><li>15.3-inch Liquid Retina display</li><li>Next-gen chip</li><li>18-hour battery life</li><li>Fanless design</li></ul>`,
      category: "computers",
      price: 1299,
      featured: true,
      status: "published",
      sortOrder: 1,
    },
  });

  await prisma.product.create({
    data: {
      name: "Tablet Pro 12",
      slug: "tablet-pro-12",
      tagline: "Thinpossible.",
      description: `<h2>Tablet Pro 12</h2><p>Outrageous performance in an impossibly thin design.</p><ul><li>12.9-inch XDR display</li><li>Next-gen chip</li><li>Thunderbolt port</li><li>All-day battery</li></ul>`,
      category: "tablets",
      price: 1099,
      featured: true,
      status: "published",
      sortOrder: 2,
    },
  });

  await prisma.product.create({
    data: {
      name: "Fitness Watch Pro",
      slug: "fitness-watch-pro",
      tagline: "Your health. Front and center.",
      description: `<h2>Fitness Watch Pro</h2><p>Advanced health sensors in a stunning design. Track workouts, heart rate, sleep, and more.</p><ul><li>Always-On Retina display</li><li>ECG and heart rate monitor</li><li>Water resistant 50m</li><li>3-day battery life</li></ul>`,
      category: "wearables",
      price: 399,
      featured: false,
      status: "published",
      sortOrder: 3,
    },
  });

  console.log("Created 4 products");

  console.log("\nSeeding complete!");
  console.log("   Admin: admin@example.com / admin123");
  console.log("   Run: npm run dev");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
