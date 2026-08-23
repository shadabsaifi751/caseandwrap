'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '@/data/products';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedDevice: string;
  selectedCutout: string;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, selectedDevice?: string, selectedCutout?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  checkoutViaWhatsApp: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = localStorage.getItem('caseandwrap_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  // Save to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem('caseandwrap_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart', e);
    }
  }, [cart]);

  const addToCart = (product: Product, selectedDevice?: string, selectedCutout?: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          product,
          quantity: 1,
          selectedDevice: selectedDevice || product.deviceModel,
          selectedCutout: selectedCutout || 'Full Wrap with Logo Cut',
        },
      ];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const checkoutViaWhatsApp = () => {
    if (cart.length === 0) return;

    let message = `*🔥 NEW ORDER INQUIRY - CASE&WRAP*%0A%0A`;
    message += `Hello Case&Wrap! I want to order the following skins:%0A`;

    cart.forEach((item, index) => {
      message += `%0A*${index + 1}. ${item.product.name}*%0A`;
      message += `• Device: ${item.selectedDevice}%0A`;
      message += `• Cutout: ${item.selectedCutout}%0A`;
      message += `• Quantity: ${item.quantity}%0A`;
      message += `• Price: ₹${item.product.price * item.quantity}%0A`;
    });

    message += `%0A*Total Amount: ₹${totalPrice}*%0A`;
    message += `• Free Shipping Across India ⚡%0A`;
    message += `%0APlease confirm availability & payment link / Rajouri Garden store pickup details.`;

    const whatsappUrl = `https://wa.me/918586061101?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isCartOpen,
        setIsCartOpen,
        checkoutViaWhatsApp,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
