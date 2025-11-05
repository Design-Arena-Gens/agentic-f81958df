"use client";

import { useState } from 'react';
import { useCart } from '@/context/cart-context';

type AddToCartProps = {
  productId: string;
  sizes: string[];
};

export function AddToCart({ productId, sizes }: AddToCartProps) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<string | undefined>(sizes[0]);
  const [adding, setAdding] = useState(false);

  async function handleAdd() {
    setAdding(true);
    addItem({ productId, quantity: 1, size: selectedSize });
    await new Promise((resolve) => setTimeout(resolve, 350));
    setAdding(false);
  }

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
          <span>Size</span>
          <button className="text-white/60 transition hover:text-white">Size guide</button>
        </div>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                selectedSize === size ? 'border-white bg-white text-zinc-950' : 'border-white/20 text-white/80 hover:border-white/40'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>
      <button
        onClick={handleAdd}
        disabled={adding || !selectedSize}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-4 text-sm font-semibold uppercase tracking-[0.3em] text-zinc-900 transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {adding ? 'Adding...' : 'Add to bag'}
      </button>
    </div>
  );
}

