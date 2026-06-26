"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, GripVertical, Eye, EyeOff, ChevronDown, Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface NavLink {
  id?: string;
  label: string;
  href: string;
  tagline?: string;
  sortOrder?: number;
}

interface NavSection {
  id?: string;
  title: string;
  links: NavLink[];
  sortOrder?: number;
}

interface NavItem {
  id?: string;
  label: string;
  href: string;
  sortOrder: number;
  isVisible: boolean;
  hasDropdown: boolean;
  sections: NavSection[];
}

const EMPTY_LINK: NavLink = { label: "", href: "", tagline: "" };
const EMPTY_SECTION: NavSection = { title: "", links: [{ ...EMPTY_LINK }] };
const EMPTY_ITEM: NavItem = {
  label: "",
  href: "/",
  sortOrder: 0,
  isVisible: true,
  hasDropdown: false,
  sections: [],
};

export default function NavigationPage() {
  const [items, setItems] = useState<NavItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<NavItem | null>(null);
  const [isNew, setIsNew] = useState(false);

  // Load all nav items
  async function loadItems() {
    try {
      const res = await fetch("/api/navigation");
      if (res.ok) {
        const data = await res.json();
        setItems(data);
      }
    } catch {
      toast.error("Failed to load navigation");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadItems(); }, []);

  async function saveItem() {
    if (!editingItem) return;
    if (!editingItem.label.trim() || !editingItem.href.trim()) {
      toast.error("Label and Href are required");
      return;
    }

    try {
      const method = isNew ? "POST" : "PUT";
      const url = isNew
        ? "/api/navigation"
        : `/api/navigation/${editingItem.id}`;

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingItem),
      });

      if (res.ok) {
        toast.success(isNew ? "Nav item created" : "Nav item updated");
        setEditingItem(null);
        loadItems();
      } else {
        toast.error("Failed to save");
      }
    } catch {
      toast.error("Failed to save");
    }
  }

  async function deleteItem(id: string, label: string) {
    if (!confirm(`Delete "${label}" and all its dropdown content?`)) return;
    try {
      const res = await fetch(`/api/navigation/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Deleted");
        loadItems();
        if (editingItem?.id === id) setEditingItem(null);
      }
    } catch {
      toast.error("Failed to delete");
    }
  }

  // Add/remove sections
  function addSection() {
    if (!editingItem) return;
    setEditingItem({
      ...editingItem,
      hasDropdown: true,
      sections: [...editingItem.sections, { ...EMPTY_SECTION, links: [{ ...EMPTY_LINK }] }],
    });
  }

  function removeSection(si: number) {
    if (!editingItem) return;
    const sections = editingItem.sections.filter((_, i) => i !== si);
    setEditingItem({ ...editingItem, sections, hasDropdown: sections.length > 0 });
  }

  function updateSection(si: number, field: string, value: string) {
    if (!editingItem) return;
    const sections = [...editingItem.sections];
    sections[si] = { ...sections[si], [field]: value };
    setEditingItem({ ...editingItem, sections });
  }

  // Add/remove links within a section
  function addLink(si: number) {
    if (!editingItem) return;
    const sections = [...editingItem.sections];
    sections[si] = {
      ...sections[si],
      links: [...sections[si].links, { ...EMPTY_LINK }],
    };
    setEditingItem({ ...editingItem, sections });
  }

  function removeLink(si: number, li: number) {
    if (!editingItem) return;
    const sections = [...editingItem.sections];
    sections[si] = {
      ...sections[si],
      links: sections[si].links.filter((_, i) => i !== li),
    };
    setEditingItem({ ...editingItem, sections });
  }

  function updateLink(si: number, li: number, field: string, value: string) {
    if (!editingItem) return;
    const sections = [...editingItem.sections];
    const links = [...sections[si].links];
    links[li] = { ...links[li], [field]: value };
    sections[si] = { ...sections[si], links };
    setEditingItem({ ...editingItem, sections });
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Navigation</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage the top navigation bar and dropdown menus
          </p>
        </div>
        <Button
          onClick={() => {
            setEditingItem({ ...EMPTY_ITEM });
            setIsNew(true);
          }}
        >
          <Plus className="h-4 w-4 mr-2" /> Add Nav Item
        </Button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-14 bg-gray-100 rounded-lg animate-pulse" />
          ))}
        </div>
      )}

      {/* Nav items list */}
      {!loading && items.length === 0 && (
        <div className="rounded-xl border bg-white p-12 text-center">
          <p className="text-gray-500 mb-4">No navigation items yet</p>
          <Button onClick={() => { setEditingItem({ ...EMPTY_ITEM }); setIsNew(true); }}>
            Add your first nav item
          </Button>
        </div>
      )}

      {!loading && items.length > 0 && (
        <div className="space-y-2">
          {items.map((item, index) => (
            <div
              key={item.id}
              className="rounded-xl border bg-white p-4 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-center gap-3">
                <GripVertical className="h-4 w-4 text-gray-300 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{item.label}</span>
                    {item.isVisible ? (
                      <Eye className="h-3 w-3 text-green-500" />
                    ) : (
                      <EyeOff className="h-3 w-3 text-gray-400" />
                    )}
                    {item.hasDropdown && (
                      <Badge variant="secondary" className="text-xs">
                        {item.sections?.length || 0} sections
                      </Badge>
                    )}
                  </div>
                  <span className="text-xs text-gray-400">{item.href}</span>
                </div>
                <span className="text-xs text-gray-400">#{item.sortOrder}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => { setEditingItem({ ...item }); setIsNew(false); }}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteItem(item.id!, item.label)}
                >
                  <Trash2 className="h-4 w-4 text-red-500" />
                </Button>
              </div>

              {/* Quick section preview */}
              {item.hasDropdown && item.sections && item.sections.length > 0 && (
                <div className="mt-3 ml-9 grid grid-cols-2 md:grid-cols-3 gap-2">
                  {item.sections.map((s) => (
                    <div key={s.id} className="text-xs text-gray-500">
                      <span className="font-medium text-gray-400">{s.title}</span>
                      <span className="text-gray-400"> ({s.links?.length || 0} links)</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 overflow-y-auto">
          <div className="fixed inset-0 bg-black/50" onClick={() => setEditingItem(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 max-h-[80vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between rounded-t-2xl z-10">
              <h2 className="text-lg font-bold">
                {isNew ? "New Navigation Item" : `Edit "${editingItem.label}"`}
              </h2>
              <button onClick={() => setEditingItem(null)} className="p-1 hover:bg-gray-100 rounded">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Form */}
            <div className="p-6 space-y-5">
              {/* Basic info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Label *</label>
                  <Input
                    value={editingItem.label}
                    onChange={(e) => setEditingItem({ ...editingItem, label: e.target.value })}
                    placeholder="e.g. Mac"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Href *</label>
                  <Input
                    value={editingItem.href}
                    onChange={(e) => setEditingItem({ ...editingItem, href: e.target.value })}
                    placeholder="e.g. /mac"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Sort Order</label>
                  <Input
                    type="number"
                    value={editingItem.sortOrder}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, sortOrder: parseInt(e.target.value) || 0 })
                    }
                  />
                </div>
                <div className="flex items-end gap-2 pb-1">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={editingItem.isVisible}
                      onChange={(e) => setEditingItem({ ...editingItem, isVisible: e.target.checked })}
                      className="h-4 w-4"
                    />
                    <span className="text-sm">Visible</span>
                  </label>
                </div>
                <div className="flex items-end gap-2 pb-1">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={editingItem.hasDropdown}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        setEditingItem({
                          ...editingItem,
                          hasDropdown: checked,
                          sections: checked && editingItem.sections.length === 0
                            ? [{ ...EMPTY_SECTION, links: [{ ...EMPTY_LINK }] }]
                            : editingItem.sections,
                        });
                      }}
                      className="h-4 w-4"
                    />
                    <span className="text-sm">Has Dropdown</span>
                  </label>
                </div>
              </div>

              {/* Dropdown Sections */}
              {editingItem.hasDropdown && (
                <div className="space-y-4 border-t pt-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">Dropdown Sections</h3>
                    <Button variant="outline" size="sm" onClick={addSection}>
                      <Plus className="h-3 w-3 mr-1" /> Add Section
                    </Button>
                  </div>

                  {editingItem.sections.map((section, si) => (
                    <div key={si} className="border rounded-lg p-4 bg-gray-50 space-y-3">
                      <div className="flex items-center gap-2">
                        <ChevronDown className="h-4 w-4 text-gray-400" />
                        <Input
                          value={section.title}
                          onChange={(e) => updateSection(si, "title", e.target.value)}
                          placeholder="Section title (e.g. Explore Mac)"
                          className="flex-1 text-sm"
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeSection(si)}
                        >
                          <Trash2 className="h-3 w-3 text-red-500" />
                        </Button>
                      </div>

                      {/* Links */}
                      <div className="space-y-2 ml-6">
                        {section.links.map((link, li) => (
                          <div key={li} className="flex items-center gap-2">
                            <span className="text-xs text-gray-400 w-5">#{li + 1}</span>
                            <Input
                              value={link.label}
                              onChange={(e) => updateLink(si, li, "label", e.target.value)}
                              placeholder="Link label"
                              className="flex-1 text-sm"
                            />
                            <Input
                              value={link.href}
                              onChange={(e) => updateLink(si, li, "href", e.target.value)}
                              placeholder="/mac"
                              className="w-32 text-sm"
                            />
                            <Input
                              value={link.tagline || ""}
                              onChange={(e) => updateLink(si, li, "tagline", e.target.value)}
                              placeholder="Tagline (optional)"
                              className="w-36 text-sm hidden lg:block"
                            />
                            {section.links.length > 1 && (
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => removeLink(si, li)}
                              >
                                <X className="h-3 w-3 text-gray-400" />
                              </Button>
                            )}
                          </div>
                        ))}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => addLink(si)}
                          className="text-xs"
                        >
                          <Plus className="h-3 w-3 mr-1" /> Add Link
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-white border-t px-6 py-4 flex items-center gap-3 rounded-b-2xl">
              <Button onClick={saveItem}>
                <Save className="h-4 w-4 mr-2" />
                {isNew ? "Create" : "Save Changes"}
              </Button>
              <Button variant="outline" onClick={() => setEditingItem(null)}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
