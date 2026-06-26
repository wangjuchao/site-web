"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export default function SettingsPage() {
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    // Settings save placeholder
    setTimeout(() => {
      toast.success("Settings saved");
      setSaving(false);
    }, 500);
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded-xl border bg-white p-6 space-y-4">
          <h2 className="font-semibold">General</h2>
          <div>
            <label className="block text-sm font-medium mb-1.5">Site Name</label>
            <Input defaultValue="SiteName" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Site Description</label>
            <Input defaultValue="Discover the latest products and innovations." />
          </div>
        </div>

        <div className="rounded-xl border bg-white p-6 space-y-4">
          <h2 className="font-semibold">Footer</h2>
          <div>
            <label className="block text-sm font-medium mb-1.5">Copyright Text</label>
            <Input defaultValue={`© ${new Date().getFullYear()} SiteName. All rights reserved.`} />
          </div>
        </div>

        <div className="rounded-xl border bg-white p-6 space-y-4">
          <h2 className="font-semibold">SEO Defaults</h2>
          <div>
            <label className="block text-sm font-medium mb-1.5">Default Meta Title</label>
            <Input defaultValue="SiteName" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Default Meta Description</label>
            <Input defaultValue="Discover the latest products and innovations." />
          </div>
        </div>

        <Button type="submit" disabled={saving}>
          <Save className="h-4 w-4 mr-2" />
          {saving ? "Saving..." : "Save Settings"}
        </Button>
      </form>
    </div>
  );
}
