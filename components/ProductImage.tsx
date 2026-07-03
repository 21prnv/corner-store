import { Product } from "@/lib/products";

// A dependency-free placeholder "image": a colored panel with the product name.
export default function ProductImage({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center rounded-md ${className}`}
      style={{ backgroundColor: product.color }}
      aria-label={`${product.name} placeholder image`}
    >
      <span className="text-sm font-semibold" style={{ color: product.accent }}>
        {product.name}
      </span>
    </div>
  );
}
