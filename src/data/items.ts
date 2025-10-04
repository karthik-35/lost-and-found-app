export type CampusItem = {
  id: string;
  title: string;
  image?: string;
  found: string;         // e.g., 9/21/2025
  drop: string;          // where it was dropped
  campus: string;        // "Discovery Park"
};

export const ITEMS: CampusItem[] = [
  {
    id: "airpods",
    title: "AirPods",
    image: "/campus/airpods.jpg",
    found: "9/21/2025",
    drop: "Library front desk B112",
    campus: "Discovery Park",
  },
  {
    id: "water-bottle",
    title: "Water bottle",
    image: "/campus/water-bottle.jpg",
    found: "9/23/2025",
    drop: "UNT student computer lab, room D206 A",
    campus: "Discovery Park",
  },
  {
    id: "eyewear",
    title: "Eyewear",
    image: "/campus/eyewear.jpg",
    found: "9/25/2025",
    drop: "Police department, room C103",
    campus: "Discovery Park",
  },
];
