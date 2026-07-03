export type Product = {
  id: string;
  name: string;
  price: number;
  // A pair of colors used to render a simple placeholder image (no network needed).
  color: string;
  accent: string;
};

export const products: Product[] = [
  { id: "mug", name: "Ceramic Mug", price: 12, color: "#fca5a5", accent: "#b91c1c" },
  { id: "tote", name: "Canvas Tote Bag", price: 18, color: "#a5b4fc", accent: "#4338ca" },
  { id: "notebook", name: "Pocket Notebook", price: 8, color: "#6ee7b7", accent: "#047857" },
  { id: "candle", name: "Scented Candle", price: 24, color: "#fcd34d", accent: "#b45309" },
];

export function formatPrice(value: number): string {
  return `$${value.toFixed(2)}`;
}
