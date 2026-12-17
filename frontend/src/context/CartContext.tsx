/**
 * CartContext — thin wrapper around Redux cart slice.
 * All existing components continue using useCart() with zero changes.
 * Redux Persist automatically saves cart to localStorage on every action.
 */
import React, { createContext, useContext, ReactNode } from 'react';
import { MenuItem, CartItem } from '@/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  addToCart as reduxAdd,
  removeFromCart as reduxRemove,
  updateQuantity as reduxUpdate,
  clearCart as reduxClear,
} from '@/store/cartSlice';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const dispatch = useAppDispatch();
  // Read cart items from Redux (persisted to localStorage automatically)
  const cartItems = useAppSelector(state => state.cart.items);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart:      (item)           => dispatch(reduxAdd(item)),
      removeFromCart: (id)             => dispatch(reduxRemove(id)),
      updateQuantity: (id, qty)        => dispatch(reduxUpdate({ id, quantity: qty })),
      clearCart:      ()               => dispatch(reduxClear()),
    }}>
      {children}
    </CartContext.Provider>
  );
};
