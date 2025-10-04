// src/components/ItemCard.tsx
import { Link } from "react-router-dom";

type Props = { id: string; title: string; image: string };

export default function ItemCard({ id, title, image }: Props) {
  return (
    <div className="overflow-hidden rounded border border-gray-300 bg-white">
      <div className="aspect-[4/3] w-full overflow-hidden">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>

      <div className="p-3">
        <h3 className="text-center text-[18px] font-semibold">{title}</h3>
      </div>

      <div className="pb-4 text-center">
        {/* RELATIVE path; works under "/" with our routes */}
        <Link to={`items/${id}`} className="claim-btn">
          Claim Item
        </Link>
      </div>
    </div>
  );
}
