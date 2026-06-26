"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface Card {
  id: string;
  title: string;
  theme: string;
  size: string;
  status: string;
  sortOrder: number;
}

export default function CardsPage() {
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchCards() {
    try {
      const res = await fetch("/api/cards?status=all");
      if (res.ok) setCards(await res.json());
    } catch {
      toast.error("Failed to load cards");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchCards(); }, []);

  async function handleDelete(id: string, title: string) {
    if (!confirm(`Delete "${title}"?`)) return;
    try {
      const res = await fetch(`/api/cards/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Card deleted");
        setCards((prev) => prev.filter((c) => c.id !== id));
      }
    } catch {
      toast.error("Failed to delete");
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Promo Cards</h1>
        <Link href="/admin/cards/new">
          <Button><Plus className="h-4 w-4 mr-2" />Add Card</Button>
        </Link>
      </div>

      {loading ? (
        <div className="rounded-xl border bg-white p-8 text-center text-gray-400">Loading...</div>
      ) : cards.length === 0 ? (
        <div className="rounded-xl border bg-white p-12 text-center">
          <p className="text-gray-500 mb-4">No cards yet</p>
          <Link href="/admin/cards/new"><Button>Create your first card</Button></Link>
        </div>
      ) : (
        <div className="rounded-xl border bg-white overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50/50">
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">Title</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase hidden md:table-cell">Theme</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase hidden md:table-cell">Size</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cards.map((c) => (
                <tr key={c.id} className="border-b last:border-0 hover:bg-gray-50/50">
                  <td className="px-4 py-3 font-medium">{c.title}</td>
                  <td className="px-4 py-3 hidden md:table-cell text-sm text-gray-500 capitalize">{c.theme}</td>
                  <td className="px-4 py-3 hidden md:table-cell text-sm capitalize">{c.size}</td>
                  <td className="px-4 py-3">
                    <Badge variant={c.status === "published" ? "success" : "secondary"}>{c.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Link href={`/admin/cards/${c.id}`}>
                        <Button variant="ghost" size="icon"><Pencil className="h-4 w-4" /></Button>
                      </Link>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(c.id, c.title)}>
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
