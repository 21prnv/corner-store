"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function Confirmation() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order") ?? "10234";

  return (
    <div className="mx-auto max-w-md text-center">
      <div className="mb-4 text-5xl">✓</div>
      <h1 className="mb-4 text-3xl font-bold">Order Confirmed</h1>
      <p className="mb-2 text-lg text-neutral-700">
        Thank you! Your order has been placed successfully.
      </p>
      <p className="mb-8 text-xl font-semibold">Order #{orderNumber}</p>
      <Link
        href="/"
        className="inline-block rounded-md bg-neutral-900 px-6 py-3 font-medium text-white hover:bg-neutral-700"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<p className="text-center">Loading…</p>}>
      <Confirmation />
    </Suspense>
  );
}
