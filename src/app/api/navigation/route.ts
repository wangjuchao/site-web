import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// GET: Full navigation tree (public, cached)
export async function GET() {
  const navItems = await prisma.navigation.findMany({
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

  return NextResponse.json(navItems, {
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}

// POST: Create a new top-level nav item (admin only)
export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const item = await prisma.navigation.create({
      data: {
        label: body.label,
        href: body.href,
        sortOrder: body.sortOrder ?? 0,
        isVisible: body.isVisible ?? true,
        hasDropdown: body.hasDropdown ?? false,
      },
    });

    revalidatePath("/");
    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    console.error("Failed to create nav item:", error);
    return NextResponse.json({ error: "Failed to create" }, { status: 500 });
  }
}
