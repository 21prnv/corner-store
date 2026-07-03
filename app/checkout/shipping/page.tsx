"use client";

import { useRouter } from "next/navigation";
import { useState, FormEvent } from "react";
import { useCart } from "@/lib/CartContext";
import CheckoutSteps from "@/components/CheckoutSteps";

export default function ShippingPage() {
  const router = useRouter();
  const { shipping, setShipping } = useCart();
  const [form, setForm] = useState(shipping);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setShipping(form);
    router.push("/checkout/delivery");
  };

  const inputClass =
    "w-full rounded-md border border-neutral-300 px-3 py-2 focus:border-neutral-900 focus:outline-none";

  return (
    <div>
      <CheckoutSteps current={1} />
      <h1 className="mb-6 text-3xl font-bold">Shipping</h1>
      <form onSubmit={handleSubmit} className="max-w-md space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Full Name</label>
          <input
            className={inputClass}
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Street Address</label>
          <input
            className={inputClass}
            required
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
        </div>
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="mb-1 block text-sm font-medium">City</label>
            <input
              className={inputClass}
              required
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
            />
          </div>
          <div className="w-32">
            <label className="mb-1 block text-sm font-medium">ZIP Code</label>
            <input
              className={inputClass}
              required
              value={form.zip}
              onChange={(e) => setForm({ ...form, zip: e.target.value })}
            />
          </div>
        </div>
        <button
          type="submit"
          className="rounded-md bg-neutral-900 px-6 py-3 font-medium text-white hover:bg-neutral-700"
        >
          Continue to Delivery
        </button>
      </form>
    </div>
  );
}
