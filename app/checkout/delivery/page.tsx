"use client";

import { useRouter } from "next/navigation";
import { FormEvent } from "react";
import { useCart, deliveryOptions } from "@/lib/CartContext";
import CheckoutSteps from "@/components/CheckoutSteps";

export default function DeliveryPage() {
  const router = useRouter();
  const { delivery, setDelivery } = useCart();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    router.push("/checkout/payment");
  };

  return (
    <div>
      <CheckoutSteps current={2} />
      <h1 className="mb-6 text-3xl font-bold">Delivery Options</h1>
      <form onSubmit={handleSubmit} className="max-w-md space-y-4">
        <div className="space-y-3">
          {deliveryOptions.map((option) => {
            const isSelected = option.id === delivery.id;
            return (
              <label
                key={option.id}
                className={`flex cursor-pointer items-center gap-3 rounded-md border px-4 py-3 ${
                  isSelected
                    ? "border-neutral-900 bg-neutral-50"
                    : "border-neutral-300 hover:bg-neutral-50"
                }`}
              >
                <input
                  type="radio"
                  name="delivery"
                  value={option.id}
                  checked={isSelected}
                  onChange={() => setDelivery(option)}
                  className="h-4 w-4"
                />
                <span className="font-medium">{option.label}</span>
              </label>
            );
          })}
        </div>
        <button
          type="submit"
          className="rounded-md bg-neutral-900 px-6 py-3 font-medium text-white hover:bg-neutral-700"
        >
          Continue to Payment
        </button>
      </form>
    </div>
  );
}
