"use client";

import { useRouter } from "next/navigation";
import { useCart } from "@/lib/CartContext";
import { formatPrice } from "@/lib/products";
import CheckoutSteps from "@/components/CheckoutSteps";

export default function ReviewPage() {
  const router = useRouter();
  const { items, subtotal, shipping, clearCart } = useCart();

  const handlePlaceOrder = () => {
    const orderNumber = 10000 + Math.floor(Math.random() * 90000);
    clearCart();
    router.push(`/confirmation?order=${orderNumber}`);
  };

  return (
    <div>
      <CheckoutSteps current={4} />
      <h1 className="mb-6 text-3xl font-bold">Review</h1>

      <section className="mb-6 rounded-lg border border-neutral-200 bg-white p-4">
        <h2 className="mb-3 text-lg font-semibold">Shipping To</h2>
        <p className="text-neutral-700">{shipping.name || "—"}</p>
        <p className="text-neutral-700">{shipping.address || "—"}</p>
        <p className="text-neutral-700">
          {[shipping.city, shipping.zip].filter(Boolean).join(", ") || "—"}
        </p>
      </section>

      <section className="mb-6 rounded-lg border border-neutral-200 bg-white p-4">
        <h2 className="mb-3 text-lg font-semibold">Order Summary</h2>
        {items.length === 0 ? (
          <p className="text-neutral-600">Your cart is empty.</p>
        ) : (
          <ul className="divide-y divide-neutral-200">
            {items.map((item) => (
              <li
                key={item.product.id}
                className="flex justify-between py-2 text-neutral-700"
              >
                <span>
                  {item.product.name} × {item.quantity}
                </span>
                <span>{formatPrice(item.product.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-3 flex justify-between border-t border-neutral-200 pt-3 font-semibold">
          <span>Total</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
      </section>

      <button
        onClick={handlePlaceOrder}
        disabled={items.length === 0}
        className="rounded-md bg-neutral-900 px-6 py-3 font-medium text-white hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Place Order
      </button>
    </div>
  );
}
