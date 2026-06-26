"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Loader2 } from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";
import Link from "next/link";

interface SearchResult {
  id: string;
  name: string;
  tagline: string | null;
  slug: string;
  type: "product";
}

export default function SearchPage() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const debouncedQuery = useDebounce(query, 300);

  const performSearch = useCallback(async (q: string) => {
    if (!q.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      if (res.ok) {
        const data = await res.json();
        setResults(data);
      }
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    performSearch(debouncedQuery);
  }, [debouncedQuery, performSearch]);

  return (
    <div className="min-h-[80vh] section-light">
      <div className="mx-auto max-w-3xl px-4 py-16">
        {/* Search Input */}
        <div className="relative mb-12">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-black/40" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-2xl border border-brand-black/10 bg-white py-4 pl-12 pr-4 text-lg outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all"
            autoFocus
          />
          {loading && (
            <Loader2 className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 animate-spin text-brand-black/40" />
          )}
        </div>

        {/* Results */}
        {results.length > 0 && (
          <div className="space-y-4">
            <p className="text-sm text-brand-black/50">
              {results.length} result{results.length !== 1 ? "s" : ""} found
            </p>
            {results.map((result) => (
              <Link
                key={result.id}
                href={`/products/${result.slug}`}
                className="block rounded-2xl bg-white p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
              >
                <h3 className="text-lg font-semibold">{result.name}</h3>
                {result.tagline && (
                  <p className="text-sm text-brand-black/60 mt-1">{result.tagline}</p>
                )}
              </Link>
            ))}
          </div>
        )}

        {/* No results */}
        {!loading && query && results.length === 0 && (
          <p className="text-center text-brand-black/50">
            No results found for &quot;{query}&quot;
          </p>
        )}

        {/* Empty state */}
        {!query && (
          <p className="text-center text-brand-black/50">
            Type to search products
          </p>
        )}
      </div>
    </div>
  );
}
