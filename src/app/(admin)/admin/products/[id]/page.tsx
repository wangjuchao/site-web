"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { CATEGORIES } from "@/lib/constants";
import { toast } from "sonner";

interface ProductForm {
  name: string;
  slug: string;
  tagline: string;
  description: string;
  category: string;
  price: string;
  featured: boolean;
  status: string;
  seoTitle: string;
  seoDesc: string;
}

export default function ProductEditPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const isNew = params.id === "new";
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState<ProductForm>({
    name: "",
    slug: "",
    tagline: "",
    description: "",
    category: "iphone",
    price: "",
    featured: false,
    status: "draft",
    seoTitle: "",
    seoDesc: "",
  });

  useEffect(() => {
    if (isNew) return;

    async function load() {
      try {
        const res = await fetch(`/api/products/${params.id}`);
        if (res.ok) {
          const p = await res.json();
          setForm({
            name: p.name || "",
            slug: p.slug || "",
            tagline: p.tagline || "",
            description: p.description || "",
            category: p.category || "iphone",
            price: p.price?.toString() || "",
            featured: p.featured || false,
            status: p.status || "draft",
            seoTitle: p.seoTitle || "",
            seoDesc: p.seoDesc || "",
          });
        } else {
          toast.error("Product not found");
          router.push("/admin/products");
        }
      } catch {
        toast.error("Failed to load product");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [params.id, isNew, router]);

  function updateField(field: keyof ProductForm, value: string | boolean) {
    setForm((prev) => {
      const updated = { ...prev, [field]: value };

      // Auto-generate slug from name
      if (field === "name" && isNew) {
        updated.slug = (value as string)
          .toLowerCase()
          .replace(/[^\w\s-]/g, "")
          .replace(/[\s_]+/g, "-")
          .replace(/^-+|-+$/g, "");
      }

      return updated;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    const method = isNew ? "POST" : "PUT";
    const url = isNew ? "/api/products" : `/api/products/${params.id}`;

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: form.price ? parseFloat(form.price) : null,
        }),
      });

      if (res.ok) {
        toast.success(isNew ? "Product created" : "Product updated");
        router.push("/admin/products");
        router.refresh();
      } else {
        const err = await res.json();
        toast.error(err.error || "Failed to save");
      }
    } catch {
      toast.error("Failed to save product");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link href="/admin/products">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <h1 className="text-2xl font-bold">
          {isNew ? "New Product" : "Edit Product"}
        </h1>
        <Badge variant={form.status === "published" ? "success" : "secondary"}>
          {form.status}
        </Badge>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded-xl border bg-white p-6 space-y-4">
          <h2 className="font-semibold">General Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Name *</label>
              <Input
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="Product name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Slug *</label>
              <Input
                value={form.slug}
                onChange={(e) => updateField("slug", e.target.value)}
                placeholder="product-slug"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Tagline</label>
            <Input
              value={form.tagline}
              onChange={(e) => updateField("tagline", e.target.value)}
              placeholder="Short product tagline"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
              rows={8}
              className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              placeholder="Product description (supports HTML for rich text)"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Category</label>
              <select
                value={form.category}
                onChange={(e) => updateField("category", e.target.value)}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Price</label>
              <Input
                type="number"
                step="0.01"
                value={form.price}
                onChange={(e) => updateField("price", e.target.value)}
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Status</label>
              <select
                value={form.status}
                onChange={(e) => updateField("status", e.target.value)}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>

          <div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => updateField("featured", e.target.checked)}
                className="h-4 w-4 rounded border-gray-300"
              />
              <span className="text-sm font-medium">Featured product</span>
            </label>
          </div>
        </div>

        {/* SEO */}
        <div className="rounded-xl border bg-white p-6 space-y-4">
          <h2 className="font-semibold">SEO</h2>
          <div>
            <label className="block text-sm font-medium mb-1.5">Meta Title</label>
            <Input
              value={form.seoTitle}
              onChange={(e) => updateField("seoTitle", e.target.value)}
              placeholder="SEO title"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Meta Description</label>
            <textarea
              value={form.seoDesc}
              onChange={(e) => updateField("seoDesc", e.target.value)}
              rows={3}
              className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              placeholder="SEO description"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Button type="submit" disabled={saving}>
            {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            <Save className="h-4 w-4 mr-2" />
            {saving ? "Saving..." : "Save Product"}
          </Button>
          <Link href="/admin/products">
            <Button variant="outline" type="button">Cancel</Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
