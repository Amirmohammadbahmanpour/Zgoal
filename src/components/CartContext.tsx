"use client";

import React, { createContext, useContext, useState } from "react";

interface CartItem {
  code: string;
  matchTitle: string;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  togglePhoto: (code: string, matchTitle: string) => void;
  hasPhoto: (code: string) => boolean;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const togglePhoto = (code: string, matchTitle: string) => {
    setItems((prev) =>
      prev.some((i) => i.code === code)
        ? prev.filter((i) => i.code !== code)
        : [...prev, { code, matchTitle }]
    );
  };

  const hasPhoto = (code: string) => items.some((i) => i.code === code);
  const clearCart = () => setItems([]);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        togglePhoto,
        hasPhoto,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
