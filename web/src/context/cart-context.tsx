"use client";

import { createContext, ReactNode, useContext, useEffect, useMemo, useReducer } from 'react';
import { productMap } from '@/data/products';

type CartItem = {
  productId: string;
  quantity: number;
  size?: string;
};

type CartState = {
  items: CartItem[];
  isOpen: boolean;
};

type Action =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: { productId: string; size?: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; size?: string; quantity: number } }
  | { type: 'TOGGLE_CART'; payload: boolean }
  | { type: 'HYDRATE'; payload: CartItem[] };

const initialState: CartState = {
  items: [],
  isOpen: false,
};

function normalizeKey(item: { productId: string; size?: string }) {
  return `${item.productId}-${item.size ?? 'default'}`;
}

function cartReducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const key = normalizeKey(action.payload);
      const existing = state.items.find((item) => normalizeKey(item) === key);
      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            normalizeKey(item) === key
              ? { ...item, quantity: Math.min(item.quantity + action.payload.quantity, 10) }
              : item,
          ),
          isOpen: true,
        };
      }

      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: Math.min(action.payload.quantity, 10) }],
        isOpen: true,
      };
    }
    case 'REMOVE_ITEM': {
      return {
        ...state,
        items: state.items.filter((item) => normalizeKey(item) !== normalizeKey(action.payload)),
      };
    }
    case 'UPDATE_QUANTITY': {
      return {
        ...state,
        items: state.items.map((item) =>
          normalizeKey(item) === normalizeKey(action.payload)
            ? { ...item, quantity: Math.max(1, Math.min(action.payload.quantity, 10)) }
            : item,
        ),
      };
    }
    case 'TOGGLE_CART':
      return { ...state, isOpen: action.payload };
    case 'HYDRATE':
      return { ...state, items: action.payload };
    default:
      return state;
  }
}

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  total: number;
  isOpen: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, size?: string) => void;
  updateQuantity: (productId: string, size: string | undefined, quantity: number) => void;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const stored = window.localStorage.getItem('cart-items');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          dispatch({ type: 'HYDRATE', payload: parsed });
        }
      }
    } catch (error) {
      console.error('Failed to hydrate cart', error);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem('cart-items', JSON.stringify(state.items));
  }, [state.items]);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = state.items.reduce((total, item) => total + item.quantity, 0);
    const totalPrice = state.items.reduce((sum, item) => {
      const product = productMap.get(item.productId);
      return product ? sum + product.price * item.quantity : sum;
    }, 0);

    return {
      items: state.items,
      itemCount,
      total: totalPrice,
      isOpen: state.isOpen,
      addItem: (item) => dispatch({ type: 'ADD_ITEM', payload: item }),
      removeItem: (productId, size) => dispatch({ type: 'REMOVE_ITEM', payload: { productId, size } }),
      updateQuantity: (productId, size, quantity) =>
        dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, size, quantity } }),
      openCart: () => dispatch({ type: 'TOGGLE_CART', payload: true }),
      closeCart: () => dispatch({ type: 'TOGGLE_CART', payload: false }),
    };
  }, [state.items, state.isOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

