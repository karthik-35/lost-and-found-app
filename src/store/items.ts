// src/store/items.ts
export type Item = {
  id: string;
  title: string;
  image: string;
  foundDate: string;
  dropLocation: string;
};

export const ITEMS: Item[] = [
  {
    id: "airpods",
    title: "AirPods",
    image: "/campus/airpods.jpg",
    foundDate: "2025-09-21",
    dropLocation: "Library front desk B112",
  },
  {
    id: "water-bottle",
    title: "Water bottle",
    image: "/campus/water-bottle.jpg",
    foundDate: "2025-09-23",
    dropLocation: "UNT Student Computer Lab, Room D206A",
  },
  {
    id: "eyewear",
    title: "Eyewear",
    image: "/campus/eyewear.jpg",
    foundDate: "2025-09-25",
    dropLocation: "Police Department, Room C103",
  },
];
