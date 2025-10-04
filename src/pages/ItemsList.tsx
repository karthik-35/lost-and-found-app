// src/pages/ItemsList.tsx
import { useMemo, useState } from "react";
import ItemCard from "../components/ItemCard";
import { ITEMS } from "../store/items"; // <-- same source as ItemDetail

export default function ItemsList() {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return ITEMS;
    return ITEMS.filter((it) => it.title.toLowerCase().includes(term));
  }, [q]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-[18px] text-gray-800">
          We found <span className="font-semibold text-green-700">{ITEMS.length}</span>{" "}
          unclaimed items.
        </p>

        <a href="#claim-anchor" className="claim-btn">File A Claim</a>
      </div>

      <div className="flex justify-end">
        <form
          role="search"
          aria-label="Site search"
          className="site-search"
          onSubmit={(e) => e.preventDefault()}
        >
          <label className="sr-only" htmlFor="home-search-input">Search</label>
          <input
            id="home-search-input"
            name="q"
            type="search"
            placeholder="Search..."
            autoComplete="off"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button type="submit" aria-label="Search">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </form>
      </div>

      <h2 className="text-lg font-semibold text-gray-800">Discovery Park campus</h2>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
        {filtered.map((it) => (
          <ItemCard key={it.id} id={it.id} title={it.title} image={it.image} />
        ))}
      </div>
    </div>
  );
}
