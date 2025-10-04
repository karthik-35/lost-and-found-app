// src/pages/ItemDetail.tsx
import { Link, useParams } from "react-router-dom";
import { useMemo } from "react";
import { ITEMS } from "../store/items";

function fmt(dt?: string) {
  if (!dt) return "";
  const d = new Date(dt);
  return (
    d.toLocaleDateString(undefined, { month: "numeric", day: "numeric", year: "2-digit" }) +
    ", " +
    d.toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
    }) +
    " " +
    Intl.DateTimeFormat().resolvedOptions().timeZone.replace("_", " ")
  );
}

export default function ItemDetail() {
  const { id } = useParams();
  const item = useMemo(() => ITEMS.find((i) => String(i.id) === String(id)), [id]);

  if (!item) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
          <h1 className="text-xl font-semibold">Item not found</h1>
          <Link to="/" className="mt-4 inline-block text-green-700 underline">
            Back to items
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1120px] px-6 py-8">
      <div className="flex items-start gap-10 overflow-x-auto">
        {/* LEFT: meta + image */}
        <div>
          <h1 className="text-[22px] font-semibold text-black">Item Found</h1>
          <h2 className="mt-3 text-[26px] font-semibold tracking-tight text-black">
            {item.title}
          </h2>

          {item.foundDate && (
            <p className="mt-3 text-[13px] text-gray-600">
              <span className="font-semibold text-black">Found:</span> {fmt(item.foundDate)}
            </p>
          )}

          {item.dropLocation && (
            <p className="mt-1 text-[13px] text-gray-600">
              <span className="font-semibold text-black">Dropped at:</span> {item.dropLocation}
            </p>
          )}

          <div className="mt-5 w-full max-w-[420px] overflow-hidden rounded-sm border border-gray-200">
            <img
              src={item.image}
              alt={item.title}
              className="h-[320px] w-full object-cover md:h-[340px]"
            />
          </div>
        </div>

        {/* RIGHT: form */}
        <div className="ml-auto w-full max-w-[450px] rounded-[10px] border border-gray-200 bg-[#f3f4f6] p-6">
          <h3 className="text-[26px] font-semibold text-black">File Claim</h3>
          <p className="mt-2 text-[15px] font-semibold text-black">
            Is this your item? If so, file a claim here.
          </p>

          <form
            className="mt-4 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Claim submitted (demo).");
            }}
          >
            <div>
              <label className="mb-1 block text-[13px] font-semibold text-black">
                CONTACT NUMBER*
              </label>
              <input
                type="text"
                placeholder="..."
                required
                className="w-full rounded-[6px] border border-gray-300 bg-white px-3 py-2 text-[14px] focus:border-gray-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[13px] font-semibold text-black">
                TO HELP US VERIFY THAT YOU ARE THE OWNER: NOTE SERIAL NUMBERS, ENGRAVINGS, OR
                ANYTHING UNIQUE THAT ONLY YOU WOULD KNOW ABOUT THIS ITEM THAT YOU WOULD LIKE
                TO SHARE WITH US.*:
              </label>
              <textarea
                rows={4}
                required
                className="w-full rounded-[6px] border border-gray-300 bg-white px-3 py-2 text-[14px] focus:border-gray-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[13px] font-semibold text-black">
                YOUR EMAIL*:
              </label>
              <input
                type="email"
                placeholder="example@example.com"
                required
                className="w-full rounded-[6px] border border-gray-300 bg-white px-3 py-2 text-[14px] focus:border-gray-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[13px] font-semibold text-black">
                CONFIRM YOUR EMAIL*:
              </label>
              <input
                type="email"
                placeholder="example@example.com"
                required
                className="w-full rounded-[6px] border border-gray-300 bg-white px-3 py-2 text-[14px] focus:border-gray-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[13px] font-semibold text-black">
                YOUR NAME*:
              </label>
              <input
                type="text"
                placeholder="John Doe"
                required
                className="w-full rounded-[6px] border border-gray-300 bg-white px-3 py-2 text-[14px] focus:border-gray-400 focus:outline-none"
              />
            </div>

            <p className="mt-1 rounded-[6px] bg-white/60 p-3 text-[13px] leading-relaxed text-gray-700">
              Pixit needs to collect your email and name in order to contact you concerning your
              claim. By submitting a claim, you agree to allow Pixit to use your name and email to
              update you on the status of your claim.
            </p>

            <div className="mt-3 flex items-center gap-4">
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#14844c] px-5 py-3 text-[16px] font-semibold text-white hover:brightness-95"
              >
                <span className="inline-block -translate-y-[1px] text-[12px]">◀</span>
                Cancel
              </Link>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#15803d] px-5 py-3 text-[16px] font-semibold text-white hover:brightness-95"
              >
                <span className="inline-block -translate-y-[1px] text-[12px]">✓</span>
                Submit Claim
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
