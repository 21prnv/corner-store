"use client";

import { createContext, useContext, useMemo, useState, ReactNode } from "react";
import { Product } from "./products";

export type CartItem = {
  product: Product;
  quantity: number;
};

export type ShippingInfo = {
  name: string;
  address: string;
  city: string;
  zip: string;
};

export type DeliveryOption = {
  id: string;
  label: string;
  price: number;
};

export const deliveryOptions: DeliveryOption[] = [
  { id: "standard", label: "Standard (Free)", price: 0 },
  { id: "express", label: "Express ($9)", price: 9 },
  { id: "overnight", label: "Overnight ($19)", price: 19 },
];

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  shipping: ShippingInfo;
  delivery: DeliveryOption;
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  setShipping: (info: ShippingInfo) => void;
  setDelivery: (option: DeliveryOption) => void;
  clearCart: () => void;
};

const emptyShipping: ShippingInfo = { name: "", address: "", city: "", zip: "" };

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [shipping, setShipping] = useState<ShippingInfo>(emptyShipping);
  const [delivery, setDelivery] = useState<DeliveryOption>(deliveryOptions[0]);

  const addItem = (product: Product) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const clearCart = () => {
    setItems([]);
    setShipping(emptyShipping);
    setDelivery(deliveryOptions[0]);
  };

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount,
      subtotal,
      shipping,
      delivery,
      addItem,
      removeItem,
      setShipping,
      setDelivery,
      clearCart,
    }),
    [items, itemCount, subtotal, shipping, delivery]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
