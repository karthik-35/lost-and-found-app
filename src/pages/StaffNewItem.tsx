import { useState } from "react";

export default function StaffNewItem() {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");

  function save(e: React.FormEvent) {
    e.preventDefault();
    alert(`(demo) would save:\n${title} @ ${location}`);
    setTitle("");
    setLocation("");
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-semibold mb-4">Add Item (demo)</h1>
      <form onSubmit={save} className="space-y-3">
        <div>
          <label className="block text-sm mb-1">Title</label>
          <input className="w-full rounded border px-3 py-2" value={title}
                 onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Silver MacBook" />
        </div>
        <div>
          <label className="block text-sm mb-1">Holding Location</label>
          <input className="w-full rounded border px-3 py-2" value={location}
                 onChange={(e) => setLocation(e.target.value)} placeholder="Library Helpdesk" />
        </div>
        <button className="rounded bg-black px-4 py-2 text-white">Save (demo)</button>
      </form>
      <p className="mt-3 text-xs text-gray-500">
        This is a placeholder. Next we’ll wire Firebase so this persists.
      </p>
    </div>
  );
}
