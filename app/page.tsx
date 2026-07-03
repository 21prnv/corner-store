"use client";

import { products, formatPrice } from "@/lib/products";
import { useCart } from "@/lib/CartContext";
import ProductImage from "@/components/ProductImage";

export default function HomePage() {
  const { addItem } = useCart();

  return (
    <div>
      <h1 className="mb-1 text-3xl font-bold">Shop Our Products</h1>
      <p className="mb-6 text-neutral-600">Handpicked goods, delivered to your door.</p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex flex-col rounded-lg border border-neutral-200 bg-white p-4"
          >
            <ProductImage product={product} className="mb-4 h-40 w-full" />
            <h2 className="text-lg font-semibold">{product.name}</h2>
            <p className="mb-4 text-neutral-600">{formatPrice(product.price)}</p>
            <button
              onClick={() => addItem(product)}
              className="mt-auto rounded-md bg-neutral-900 px-4 py-2 font-medium text-white hover:bg-neutral-700"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
