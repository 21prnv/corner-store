"use client";

import Link from "next/link";
import { useCart } from "@/lib/CartContext";
import { formatPrice } from "@/lib/products";
import ProductImage from "@/components/ProductImage";

export default function CartPage() {
  const { items, subtotal, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <div>
        <h1 className="mb-4 text-3xl font-bold">Your Cart</h1>
        <p className="mb-6 text-neutral-600">Your cart is empty.</p>
        <Link
          href="/"
          className="rounded-md bg-neutral-900 px-4 py-2 font-medium text-white hover:bg-neutral-700"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Your Cart</h1>
      <ul className="mb-6 divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white">
        {items.map((item) => (
          <li key={item.product.id} className="flex items-center gap-4 p-4">
            <ProductImage product={item.product} className="h-16 w-16 shrink-0" />
            <div className="flex-1">
              <p className="font-semibold">{item.product.name}</p>
              <p className="text-sm text-neutral-600">
                {formatPrice(item.product.price)} × {item.quantity}
              </p>
            </div>
            <p className="font-medium">
              {formatPrice(item.product.price * item.quantity)}
            </p>
            <button
              onClick={() => removeItem(item.product.id)}
              className="rounded-md border border-neutral-300 px-3 py-1 text-sm hover:bg-neutral-100"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between border-t border-neutral-200 pt-4">
        <p className="text-lg font-semibold">Subtotal</p>
        <p className="text-lg font-semibold">{formatPrice(subtotal)}</p>
      </div>

      <div className="mt-6 flex justify-end">
        <Link
          href="/checkout/shipping"
          className="rounded-md bg-neutral-900 px-6 py-3 font-medium text-white hover:bg-neutral-700"
        >
          Checkout
        </Link>
      </div>
    </div>
  );
}
