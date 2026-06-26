# SiteName — Universal Website Template

A modern, full-stack website template built with Next.js 14. Ready to use out of the box.

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: SQLite (development) / PostgreSQL (production)
- **Auth**: Auth.js v5 (NextAuth) - Credentials provider
- **Animations**: Motion (Framer Motion)
- **Admin UI**: Custom shadcn/ui-style components

## Features

### Public Site
- Hero banner sections (full-viewport, dark/light themes)
- Promotional card grid with staggered animations
- Product search with debounced input
- Responsive design (mobile-first)
- Scroll-triggered animations (fade-in-up, stagger)

### Admin Panel
- Dashboard with content stats
- Product CRUD (name, slug, description, category, price, status)
- Hero Banner management (title, subtitle, CTAs, images, themes)
- Promo Card management
- Media library with file upload
- Settings management

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
npm install --ignore-scripts
node node_modules/prisma/build/index.js generate
node node_modules/prisma/build/index.js migrate dev --name init
node node_modules/tsx/dist/cli.mjs prisma/seed.ts
```

### Development

```bash
npm run dev
```

Visit:
- Public site: http://localhost:3000
- Admin login: http://localhost:3000/login

### Default Admin Account

- Email: `admin@example.com`
- Password: `admin123`

## Project Structure

```
src/
├── app/
│   ├── (public)/          # Marketing site (Navbar + Footer)
│   │   ├── page.tsx       # Homepage
│   │   ├── search/        # Search page
│   │   └── _components/  # Nav, Hero, Cards, Footer
│   ├── (admin)/           # Admin panel
│   │   ├── login/         # Login page
│   │   └── admin/        # Dashboard, Products, Banners, Cards, Media
│   └── api/               # REST API endpoints
├── components/
│   ├── ui/                # Base UI components
│   ├── animations/        # FadeInUp, Stagger, etc.
│   └── providers/         # SessionProvider
├── lib/                   # Utilities, Prisma client, Auth config
├── hooks/                 # Custom React hooks
└── types/                 # TypeScript interfaces
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Production build
- `npm run seed` - Seed database with sample data
- `npm run migrate` - Run database migrations
- `npm run studio` - Open Prisma Studio

## Environment Variables

Copy `.env` and `.env.local` and adjust values:
- `DATABASE_URL` - Database connection string
- `AUTH_SECRET` - Authentication secret key
- `AUTH_URL` - Site URL
