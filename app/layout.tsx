import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/CartContext";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Corner Store",
  description: "A tiny demo online store.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <main className="mx-auto max-w-4xl px-4 py-8">{children}</main>
          <footer className="mx-auto max-w-4xl px-4 py-8 text-center text-sm text-neutral-500">
            © 2026 Corner Store — a demo shop.
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
