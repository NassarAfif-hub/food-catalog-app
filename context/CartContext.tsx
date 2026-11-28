import React, { createContext, useContext, useState } from 'react';
import { FoodItem } from '../data/foods';

export interface CartItem {
  food: FoodItem;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (food: FoodItem) => void;
  increaseQty: (foodId: string) => void;
  decreaseQty: (foodId: string) => void;
  removeFromCart: (foodId: string) => void;
  clearCart: () => void;
  totalPrice: number;
  totalItems: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (food: FoodItem) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.food.id === food.id);
      if (existing) {
        return prev.map((item) =>
          item.food.id === food.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { food, quantity: 1 }];
    });
  };

  const increaseQty = (foodId: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.food.id === foodId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (foodId: string) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.food.id === foodId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (foodId: string) => {
    setItems((prev) => prev.filter((item) => item.food.id !== foodId));
  };

  const clearCart = () => setItems([]);

  const totalPrice = items.reduce((sum, item) => sum + item.food.price * item.quantity, 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        increaseQty,
        decreaseQty,
        removeFromCart,
        clearCart,
        totalPrice,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};