// src/App.tsx
import { Link, Outlet } from "react-router-dom";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-[#0b5c2a] text-white">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <span className="text-[40px] leading-none font-extrabold tracking-tight">
            Lost and Found
          </span>
        </div>
      </header>

      <div className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-6 text-sm">
          <Link to="/" className="text-gray-700 hover:underline">Browse Items</Link>
          {/* This just scrolls to the section on the items page if you want */}
          <a
            href="#"
            className="text-gray-700 hover:underline"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById("claim-anchor");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            File A Claim
          </a>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
