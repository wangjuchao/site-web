import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// GET single nav item with sections/links
export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const item = await prisma.navigation.findUnique({
    where: { id: params.id },
    include: {
      sections: {
        orderBy: { sortOrder: "asc" },
        include: {
          links: { orderBy: { sortOrder: "asc" } },
        },
      },
    },
  });

  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(item);
}

// PUT: Update nav item AND its sections/links in one call
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();

    // Update the nav item itself
    const item = await prisma.navigation.update({
      where: { id: params.id },
      data: {
        label: body.label,
        href: body.href,
        sortOrder: body.sortOrder,
        isVisible: body.isVisible,
        hasDropdown: body.hasDropdown,
      },
    });

    // If sections provided, replace them all (delete old, create new)
    if (body.sections && Array.isArray(body.sections)) {
      // Delete existing sections (cascades to links)
      await prisma.navSection.deleteMany({
        where: { navigationId: params.id },
      });

      // Create new sections with links
      for (let si = 0; si < body.sections.length; si++) {
        const section = body.sections[si];
        const created = await prisma.navSection.create({
          data: {
            navigationId: params.id,
            title: section.title,
            sortOrder: si,
            links: {
              create: (section.links || []).map(
                (link: { label: string; href: string; tagline?: string }, li: number) => ({
                  label: link.label,
                  href: link.href,
                  tagline: link.tagline || null,
                  sortOrder: li,
                })
              ),
            },
          },
        });
      }
    }

    revalidatePath("/");
    revalidatePath("/api/navigation");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to update nav item:", error);
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

// DELETE: Remove nav item (cascades to sections/links)
export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await prisma.navigation.delete({ where: { id: params.id } });
    revalidatePath("/");
    revalidatePath("/api/navigation");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
