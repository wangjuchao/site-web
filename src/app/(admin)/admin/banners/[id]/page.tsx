"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function BannerEditPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const isNew = params.id === "new";
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    ctaText: "",
    ctaLink: "",
    ctaSecondaryText: "",
    ctaSecondaryLink: "",
    imageUrl: "",
    theme: "dark",
    sortOrder: 0,
    status: "draft",
  });

  useEffect(() => {
    if (isNew) return;
    async function load() {
      try {
        const res = await fetch(`/api/banners/${params.id}`);
        if (res.ok) {
          const b = await res.json();
          setForm({
            title: b.title || "",
            subtitle: b.subtitle || "",
            ctaText: b.ctaText || "",
            ctaLink: b.ctaLink || "",
            ctaSecondaryText: b.ctaSecondaryText || "",
            ctaSecondaryLink: b.ctaSecondaryLink || "",
            imageUrl: b.imageUrl || "",
            theme: b.theme || "dark",
            sortOrder: b.sortOrder || 0,
            status: b.status || "draft",
          });
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [params.id, isNew]);

  function update(field: string, value: string | number) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const method = isNew ? "POST" : "PUT";
    const url = isNew ? "/api/banners" : `/api/banners/${params.id}`;
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        toast.success(isNew ? "Banner created" : "Banner updated");
        router.push("/admin/banners");
        router.refresh();
      } else {
        toast.error("Failed to save");
      }
    } catch {
      toast.error("Failed to save");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  const Field = ({ label, value, onChange, ...rest }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string; required?: boolean }) => (
    <div>
      <label className="block text-sm font-medium mb-1.5">{label}{rest.required ? " *" : ""}</label>
      <Input value={value} onChange={(e) => onChange(e.target.value)} {...rest} />
    </div>
  );

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/admin/banners"><Button variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button></Link>
        <h1 className="text-2xl font-bold">{isNew ? "New Banner" : "Edit Banner"}</h1>
        <Badge variant={form.status === "published" ? "success" : "secondary"}>{form.status}</Badge>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded-xl border bg-white p-6 space-y-4">
          <h2 className="font-semibold">Content</h2>
          <Field label="Title" value={form.title} onChange={(v) => update("title", v)} required placeholder="Hero title" />
          <Field label="Subtitle" value={form.subtitle} onChange={(v) => update("subtitle", v)} placeholder="Hero subtitle" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="CTA Text" value={form.ctaText} onChange={(v) => update("ctaText", v)} placeholder='e.g. "Learn more"' />
            <Field label="CTA Link" value={form.ctaLink} onChange={(v) => update("ctaLink", v)} placeholder="/products/..." />
            <Field label="Secondary CTA Text" value={form.ctaSecondaryText} onChange={(v) => update("ctaSecondaryText", v)} placeholder='e.g. "Buy"' />
            <Field label="Secondary CTA Link" value={form.ctaSecondaryLink} onChange={(v) => update("ctaSecondaryLink", v)} placeholder="/products/..." />
          </div>

          <Field label="Image URL" value={form.imageUrl} onChange={(v) => update("imageUrl", v)} required placeholder="https://..." />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Theme</label>
              <select value={form.theme} onChange={(e) => update("theme", e.target.value)} className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                <option value="dark">Dark</option>
                <option value="light">Light</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Order</label>
              <Input type="number" value={form.sortOrder} onChange={(e) => update("sortOrder", parseInt(e.target.value) || 0)} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Status</label>
              <select value={form.status} onChange={(e) => update("status", e.target.value)} className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button type="submit" disabled={saving}>
            {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            <Save className="h-4 w-4 mr-2" />
            {saving ? "Saving..." : "Save Banner"}
          </Button>
          <Link href="/admin/banners"><Button variant="outline" type="button">Cancel</Button></Link>
        </div>
      </form>
    </div>
  );
}
