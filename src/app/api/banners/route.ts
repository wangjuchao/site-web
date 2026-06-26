import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") || "published";

  const where = status === "all" ? {} : { status };

  const banners = await prisma.heroBanner.findMany({
    where,
    orderBy: { sortOrder: "asc" },
  });

  return NextResponse.json(banners, {
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const banner = await prisma.heroBanner.create({
      data: {
        title: body.title,
        subtitle: body.subtitle,
        ctaText: body.ctaText,
        ctaLink: body.ctaLink,
        ctaSecondaryText: body.ctaSecondaryText,
        ctaSecondaryLink: body.ctaSecondaryLink,
        imageUrl: body.imageUrl,
        theme: body.theme || "dark",
        sortOrder: body.sortOrder || 0,
        status: body.status || "draft",
      },
    });

    revalidatePath("/");
    return NextResponse.json(banner, { status: 201 });
  } catch (error) {
    console.error("Failed to create banner:", error);
    return NextResponse.json({ error: "Failed to create" }, { status: 500 });
  }
}
