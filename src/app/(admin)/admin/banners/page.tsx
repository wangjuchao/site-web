"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface Banner {
  id: string;
  title: string;
  theme: string;
  status: string;
  sortOrder: number;
}

export default function BannersPage() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchBanners() {
    try {
      const res = await fetch("/api/banners?status=all");
      if (res.ok) setBanners(await res.json());
    } catch {
      toast.error("Failed to load banners");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchBanners(); }, []);

  async function handleDelete(id: string, title: string) {
    if (!confirm(`Delete "${title}"?`)) return;
    try {
      const res = await fetch(`/api/banners/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Banner deleted");
        setBanners((prev) => prev.filter((b) => b.id !== id));
      }
    } catch {
      toast.error("Failed to delete");
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Hero Banners</h1>
        <Link href="/admin/banners/new">
          <Button><Plus className="h-4 w-4 mr-2" />Add Banner</Button>
        </Link>
      </div>

      {loading ? (
        <div className="rounded-xl border bg-white p-8 text-center text-gray-400">Loading...</div>
      ) : banners.length === 0 ? (
        <div className="rounded-xl border bg-white p-12 text-center">
          <p className="text-gray-500 mb-4">No banners yet</p>
          <Link href="/admin/banners/new"><Button>Create your first banner</Button></Link>
        </div>
      ) : (
        <div className="rounded-xl border bg-white overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50/50">
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">Title</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase hidden md:table-cell">Theme</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase hidden sm:table-cell">Order</th>
                <th className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {banners.map((b) => (
                <tr key={b.id} className="border-b last:border-0 hover:bg-gray-50/50">
                  <td className="px-4 py-3 font-medium">{b.title}</td>
                  <td className="px-4 py-3 hidden md:table-cell text-sm text-gray-500 capitalize">{b.theme}</td>
                  <td className="px-4 py-3">
                    <Badge variant={b.status === "published" ? "success" : "secondary"}>{b.status}</Badge>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell text-sm">{b.sortOrder}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Link href={`/admin/banners/${b.id}`}>
                        <Button variant="ghost" size="icon"><Pencil className="h-4 w-4" /></Button>
                      </Link>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(b.id, b.title)}>
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
