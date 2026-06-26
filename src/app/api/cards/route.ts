import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") || "published";

  const where = status === "all" ? {} : { status };

  const cards = await prisma.promoCard.findMany({
    where,
    orderBy: { sortOrder: "asc" },
  });

  return NextResponse.json(cards, {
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
    const card = await prisma.promoCard.create({
      data: {
        title: body.title,
        subtitle: body.subtitle,
        imageUrl: body.imageUrl,
        link: body.link,
        theme: body.theme || "dark",
        size: body.size || "small",
        sortOrder: body.sortOrder || 0,
        status: body.status || "draft",
      },
    });

    revalidatePath("/");
    return NextResponse.json(card, { status: 201 });
  } catch (error) {
    console.error("Failed to create card:", error);
    return NextResponse.json({ error: "Failed to create" }, { status: 500 });
  }
}
