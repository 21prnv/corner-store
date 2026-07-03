"use client";

import { useRouter } from "next/navigation";
import { useState, FormEvent } from "react";
import CheckoutSteps from "@/components/CheckoutSteps";

export default function PaymentPage() {
  const router = useRouter();
  const [card, setCard] = useState({ number: "", expiry: "", cvc: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Fake payment — any input is accepted.
    router.push("/checkout/review");
  };

  const inputClass =
    "w-full rounded-md border border-neutral-300 px-3 py-2 focus:border-neutral-900 focus:outline-none";

  return (
    <div>
      <CheckoutSteps current={3} />
      <h1 className="mb-6 text-3xl font-bold">Payment</h1>
      <form onSubmit={handleSubmit} className="max-w-md space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Card Number</label>
          <input
            className={inputClass}
            required
            placeholder="4242 4242 4242 4242"
            value={card.number}
            onChange={(e) => setCard({ ...card, number: e.target.value })}
          />
        </div>
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="mb-1 block text-sm font-medium">Expiry</label>
            <input
              className={inputClass}
              required
              placeholder="12/28"
              value={card.expiry}
              onChange={(e) => setCard({ ...card, expiry: e.target.value })}
            />
          </div>
          <div className="w-32">
            <label className="mb-1 block text-sm font-medium">CVC</label>
            <input
              className={inputClass}
              required
              placeholder="123"
              value={card.cvc}
              onChange={(e) => setCard({ ...card, cvc: e.target.value })}
            />
          </div>
        </div>
        <p className="text-sm text-neutral-500">
          This is a demo. No real payment is processed — any input works.
        </p>
        <button
          type="submit"
          className="rounded-md bg-neutral-900 px-6 py-3 font-medium text-white hover:bg-neutral-700"
        >
          Continue to Review
        </button>
      </form>
    </div>
  );
}
