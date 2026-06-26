import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") || "";

  if (!q.trim()) {
    return NextResponse.json([]);
  }

  const query = q.trim();

  const products = await prisma.product.findMany({
    where: {
      status: "published",
      OR: [
        { name: { contains: query } },
        { tagline: { contains: query } },
        { description: { contains: query } },
      ],
    },
    select: {
      id: true,
      name: true,
      tagline: true,
      slug: true,
    },
    take: 20,
  });

  const results = products.map((p) => ({
    ...p,
    type: "product" as const,
  }));

  return NextResponse.json(results);
}
