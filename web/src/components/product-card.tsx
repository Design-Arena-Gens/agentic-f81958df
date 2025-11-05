import Link from 'next/link';
import { Product } from '@/data/products';
import { formatCurrency } from '@/lib/format';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 transition hover:border-white/20"
    >
      <div className="relative h-72 overflow-hidden">
        <div
          className="h-full w-full bg-cover bg-center transition duration-700 group-hover:scale-105"
          style={{
            backgroundImage: `url(${product.image})`,
          }}
        />
        {product.badges?.length ? (
          <div className="absolute left-4 top-4 flex flex-col gap-2 text-xs font-semibold uppercase">
            {product.badges.map((badge) => (
              <span key={badge} className="rounded-full bg-white/90 px-3 py-1 text-zinc-900">
                {badge}
              </span>
            ))}
          </div>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-2 px-5 py-4">
        <div className="flex items-center justify-between text-sm text-zinc-400">
          <span>{product.categories[0]}</span>
          <span>{product.colors.length} colors</span>
        </div>
        <p className="text-lg font-semibold text-white">{product.name}</p>
        <p className="flex-1 text-sm text-zinc-400 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between pt-2 text-sm font-semibold text-white">
          <span>{formatCurrency(product.price)}</span>
          <span className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.25em] text-white/70">
            View
            <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3 w-3" fill="currentColor">
              <path d="m6.2 3.5 4.8 4.8-4.8 4.8-1.4-1.4L8.2 8l-3.4-3.4 1.4-1.4Z" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}

