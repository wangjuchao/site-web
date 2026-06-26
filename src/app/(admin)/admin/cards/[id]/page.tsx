"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function CardEditPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const isNew = params.id === "new";
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    imageUrl: "",
    link: "",
    theme: "dark",
    size: "small",
    sortOrder: 0,
    status: "draft",
  });

  useEffect(() => {
    if (isNew) return;
    async function load() {
      try {
        const res = await fetch(`/api/cards/${params.id}`);
        if (res.ok) {
          const c = await res.json();
          setForm({
            title: c.title || "",
            subtitle: c.subtitle || "",
            imageUrl: c.imageUrl || "",
            link: c.link || "",
            theme: c.theme || "dark",
            size: c.size || "small",
            sortOrder: c.sortOrder || 0,
            status: c.status || "draft",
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
    const url = isNew ? "/api/cards" : `/api/cards/${params.id}`;
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        toast.success(isNew ? "Card created" : "Card updated");
        router.push("/admin/cards");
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
        <Link href="/admin/cards"><Button variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button></Link>
        <h1 className="text-2xl font-bold">{isNew ? "New Card" : "Edit Card"}</h1>
        <Badge variant={form.status === "published" ? "success" : "secondary"}>{form.status}</Badge>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded-xl border bg-white p-6 space-y-4">
          <h2 className="font-semibold">Content</h2>
          <Field label="Title" value={form.title} onChange={(v) => update("title", v)} required placeholder="Card title" />
          <Field label="Subtitle" value={form.subtitle} onChange={(v) => update("subtitle", v)} placeholder="Card subtitle" />
          <Field label="Image URL" value={form.imageUrl} onChange={(v) => update("imageUrl", v)} required placeholder="https://..." />
          <Field label="Link" value={form.link} onChange={(v) => update("link", v)} placeholder="/products/..." />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Theme</label>
              <select value={form.theme} onChange={(e) => update("theme", e.target.value)} className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                <option value="dark">Dark</option>
                <option value="light">Light</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Size</label>
              <select value={form.size} onChange={(e) => update("size", e.target.value)} className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                <option value="small">Small</option>
                <option value="large">Large</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Order</label>
              <Input type="number" value={form.sortOrder} onChange={(e) => update("sortOrder", parseInt(e.target.value) || 0)} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Status</label>
            <select value={form.status} onChange={(e) => update("status", e.target.value)} className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button type="submit" disabled={saving}>
            {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            <Save className="h-4 w-4 mr-2" />
            {saving ? "Saving..." : "Save Card"}
          </Button>
          <Link href="/admin/cards"><Button variant="outline" type="button">Cancel</Button></Link>
        </div>
      </form>
    </div>
  );
}
