// ============================================================
//  SiteName — Universal Website Template
//  Replace "SiteName" with your brand name to customize.
// ============================================================

export const SITE_NAME = "SiteName";
export const SITE_DESC = "Discover the latest products and innovations.";

export const NAV_ITEMS = [
  { label: "Store", href: "/store" },
  { label: "Phones", href: "/phones" },
  { label: "Computers", href: "/computers" },
  { label: "Tablets", href: "/tablets" },
  { label: "Wearables", href: "/wearables" },
  { label: "Audio", href: "/audio" },
  { label: "Smart Home", href: "/smart-home" },
  { label: "Accessories", href: "/accessories" },
  { label: "About", href: "/about" },
  { label: "Support", href: "/support" },
] as const;

export interface MegaMenuSection {
  title: string;
  links: { label: string; href: string; tagline?: string }[];
}

export const MEGA_MENU: Record<string, { sections: MegaMenuSection[] }> = {
  Phones: {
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
          { label: "Phone Accessories", href: "/accessories" },
        ],
      },
    ],
  },
  Computers: {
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
  Tablets: {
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
          { label: "Tablet Accessories", href: "/accessories" },
        ],
      },
    ],
  },
  Wearables: {
    sections: [
      {
        title: "Explore Wearables",
        links: [
          { label: "Watch Ultra", href: "/wearables", tagline: "The ultimate sports watch" },
          { label: "Watch Series", href: "/wearables", tagline: "Thinstant classic" },
          { label: "Watch SE", href: "/wearables", tagline: "Heavy on features. Light on price" },
        ],
      },
      {
        title: "More from Wearables",
        links: [
          { label: "Compare Watches", href: "/wearables" },
          { label: "Watch Bands", href: "/accessories" },
          { label: "Fitness", href: "/wearables" },
        ],
      },
    ],
  },
  Audio: {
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
          { label: "Music", href: "/entertainment" },
          { label: "Accessories", href: "/accessories" },
        ],
      },
    ],
  },
  "Smart Home": {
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
  Accessories: {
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
};

export const CATEGORIES = [
  { value: "phones", label: "Phones" },
  { value: "computers", label: "Computers" },
  { value: "tablets", label: "Tablets" },
  { value: "wearables", label: "Wearables" },
  { value: "audio", label: "Audio" },
  { value: "smart-home", label: "Smart Home" },
  { value: "accessories", label: "Accessories" },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: "Shop and Learn",
    links: [
      { label: "Store", href: "/store" },
      { label: "Phones", href: "/phones" },
      { label: "Computers", href: "/computers" },
      { label: "Tablets", href: "/tablets" },
      { label: "Wearables", href: "/wearables" },
      { label: "Audio", href: "/audio" },
      { label: "Smart Home", href: "/smart-home" },
      { label: "Accessories", href: "/accessories" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Manage Your Account", href: "#" },
      { label: "Account Settings", href: "#" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Newsroom", href: "#" },
      { label: "Leadership", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Investors", href: "#" },
    ],
  },
  {
    title: "Values",
    links: [
      { label: "Accessibility", href: "#" },
      { label: "Education", href: "#" },
      { label: "Environment", href: "#" },
      { label: "Privacy", href: "#" },
    ],
  },
];

export const ADMIN_NAV = [
  { label: "Dashboard", href: "/admin", icon: "LayoutDashboard" },
  { label: "Products", href: "/admin/products", icon: "Package" },
  { label: "Hero Banners", href: "/admin/banners", icon: "Image" },
  { label: "Promo Cards", href: "/admin/cards", icon: "Grid3x3" },
  { label: "Navigation", href: "/admin/navigation", icon: "Navigation" },
  { label: "Media Library", href: "/admin/media", icon: "FolderOpen" },
  { label: "Settings", href: "/admin/settings", icon: "Settings" },
] as const;
