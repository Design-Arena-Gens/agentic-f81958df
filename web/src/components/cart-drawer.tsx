"use client";

import Link from 'next/link';
import { useMemo } from 'react';
import { useCart } from '@/context/cart-context';
import { productMap } from '@/data/products';
import { formatCurrency } from '@/lib/format';

export function CartDrawer() {
  const { isOpen, closeCart, items, total, updateQuantity, removeItem } = useCart();

  const groupedItems = useMemo(() => {
    return items
      .map((item) => {
        const product = productMap.get(item.productId);
        if (!product) return null;
        return {
          ...item,
          product,
          lineTotal: product.price * item.quantity,
        };
      })
      .filter(Boolean) as Array<{
      productId: string;
      quantity: number;
      size?: string;
      product: { name: string; slug: string; price: number; image: string; colors: string[] };
      lineTotal: number;
    }>;
  }, [items]);

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      <div
        className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={closeCart}
      />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-zinc-950 text-white shadow-2xl transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/70">Your bag</p>
            <p className="text-xs text-zinc-400">Complimentary shipping on orders over $200.</p>
          </div>
          <button onClick={closeCart} className="rounded-full bg-white/10 p-2 hover:bg-white/20" aria-label="Close cart">
            <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4">
              <path
                fill="currentColor"
                d="m15.3 5.3-4.6 4.6 4.6 4.6-1.4 1.4-4.6-4.6-4.6 4.6-1.4-1.4 4.6-4.6-4.6-4.6L5.7 3.9l4.6 4.6 4.6-4.6z"
              />
            </svg>
          </button>
        </div>
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          {groupedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-sm text-zinc-400">
              <p>Your bag is currently empty.</p>
              <Link href="/products" className="mt-6 rounded-full bg-white px-4 py-2 text-sm font-semibold text-zinc-900">
                Shop new arrivals
              </Link>
            </div>
          ) : (
            groupedItems.map((item) => (
              <div key={`${item.productId}-${item.size ?? 'default'}`} className="flex gap-4">
                <div
                  className="h-24 w-24 flex-none overflow-hidden rounded-xl border border-white/10 bg-cover bg-center"
                  style={{ backgroundImage: `url(${item.product.image})` }}
                />
                <div className="flex flex-1 flex-col gap-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link href={`/products/${item.product.slug}`} className="text-sm font-semibold text-white">
                        {item.product.name}
                      </Link>
                      <p className="text-xs text-zinc-500">{item.size ?? 'Size flexible'}</p>
                    </div>
                    <button
                      onClick={() => removeItem(item.productId, item.size)}
                      className="text-xs text-zinc-500 transition hover:text-white"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          item.quantity <= 1
                            ? removeItem(item.productId, item.size)
                            : updateQuantity(item.productId, item.size, item.quantity - 1)
                        }
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-white transition hover:border-white/40"
                        aria-label="Decrease quantity"
                      >
                        –
                      </button>
                      <span className="w-6 text-center text-sm text-white">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-white transition hover:border-white/40"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-semibold text-white">{formatCurrency(item.lineTotal)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="border-t border-white/10 px-6 py-6">
          <div className="flex items-center justify-between text-sm text-zinc-400">
            <span>Subtotal</span>
            <span className="text-lg font-semibold text-white">{formatCurrency(total)}</span>
          </div>
          <p className="mt-2 text-xs text-zinc-500">Taxes calculated at checkout.</p>
          <button className="mt-6 w-full rounded-full bg-white py-3 text-sm font-semibold uppercase tracking-[0.3em] text-zinc-900 transition hover:bg-zinc-200">
            Proceed to checkout
          </button>
        </div>
      </aside>
    </div>
  );
}
