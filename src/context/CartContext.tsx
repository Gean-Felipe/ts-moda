import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem, Product, ProductColor } from '../types/store';
import { getEffectivePrice } from '../utils/format';

interface CartContextValue {
  items: CartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, size: string, color: ProductColor, quantity?: number) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  totalSavings: number;
}

const STORAGE_KEY = 'ts_moda_cart_v1';

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues in private browsing
    }
  }, [items]);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const addItem = (
    product: Product,
    size: string,
    color: ProductColor,
    quantity = 1
  ) => {
    const safeQty = Math.max(1, Math.min(20, quantity));
    const key = `${product.id}__${size}__${color.name}`;
    const unitPrice = getEffectivePrice(product);

    setItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(20, item.quantity + safeQty) }
            : item
        );
      }

      const nextItem: CartItem = {
        key,
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: product.images[0]?.url ?? '',
        department: product.department,
        categoryLabel: product.categoryLabel,
        unitPrice,
        originalPrice: product.price,
        size,
        color,
        quantity: safeQty,
      };
      return [...prev, nextItem];
    });

    setIsCartOpen(true);
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  };

  const updateQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(key);
      return;
    }
    const clamped = Math.min(20, quantity);
    setItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: clamped } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const { totalItems, subtotal, totalSavings } = useMemo(() => {
    return items.reduce(
      (acc, item) => {
        acc.totalItems += item.quantity;
        acc.subtotal += item.unitPrice * item.quantity;
        if (item.originalPrice > item.unitPrice) {
          acc.totalSavings += (item.originalPrice - item.unitPrice) * item.quantity;
        }
        return acc;
      },
      { totalItems: 0, subtotal: 0, totalSavings: 0 }
    );
  }, [items]);

  const value: CartContextValue = {
    items,
    isCartOpen,
    openCart,
    closeCart,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems,
    subtotal,
    totalSavings,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart deve ser utilizado dentro de CartProvider');
  }
  return ctx;
}
