import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getProductBySlug, getRelatedProducts, products } from "@/data/products";
import { formatCurrency } from "@/lib/format";
import { AddToCart } from "@/components/add-to-cart";
import { ProductGrid } from "@/components/product-grid";

type ProductPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) {
    return {
      title: 'Product not found | Meridian Atelier',
    };
  }

  return {
    title: `${product.name} | Meridian Atelier`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [
        {
          url: product.image,
        },
      ],
    },
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product.id, 4);

  return (
    <div className="space-y-16">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="relative h-80 overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 sm:h-96">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${product.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-black/5 to-transparent" />
            </div>
            <div className="grid gap-6">
              <div
                className="h-44 rounded-3xl border border-white/10 bg-cover bg-center"
                style={{ backgroundImage: `url(${product.image}&sat=-40)` }}
              />
              <div
                className="h-44 rounded-3xl border border-white/10 bg-cover bg-center"
                style={{ backgroundImage: `url(${product.image}&exp=-20)` }}
              />
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-sm text-zinc-300">
            <h2 className="text-base font-semibold uppercase tracking-[0.3em] text-white/70">Fabric story</h2>
            <p className="mt-4 leading-relaxed">
              Crafted with a custom technical weave that blends recycled microfibre yarn with natural modal for breathability. Finished with a slate-resistant coating and ultrasonic bonded seams to limit friction.
            </p>
            <ul className="mt-6 grid gap-3 text-xs uppercase tracking-[0.2em] text-white/60 sm:grid-cols-3">
              <li>Four-way stretch</li>
              <li>Moisture control</li>
              <li>Wrinkle resistant</li>
              <li>Machine washable</li>
              <li>Responsibly sourced</li>
              <li>Climate neutral</li>
            </ul>
          </div>
        </div>
        <aside className="space-y-8">
          <div className="space-y-4">
            <Link href="/products" className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
              {product.categories.join(' / ')}
            </Link>
            <h1 className="text-4xl font-semibold text-white sm:text-5xl">{product.name}</h1>
            <p className="text-sm text-zinc-400 sm:text-base">{product.description}</p>
            <p className="text-2xl font-semibold text-white">{formatCurrency(product.price)}</p>
            <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.3em] text-white/60">
              {product.colors.map((color) => (
                <span key={color} className="rounded-full border border-white/10 px-3 py-2">
                  {color}
                </span>
              ))}
            </div>
          </div>
          <AddToCart productId={product.id} sizes={product.sizes} />
          <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-6 text-xs text-white/70">
            <h3 className="text-sm font-semibold text-white">Shipping & returns</h3>
            <p>Complimentary standard shipping on all orders over $200 within the continental US.</p>
            <p>Easy returns within 30 days. Prepaid label included with every order.</p>
          </div>
        </aside>
      </div>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-white">You may also like</h2>
          <Link href="/products" className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
            Shop all
          </Link>
        </div>
        <ProductGrid products={related} />
      </section>
    </div>
  );
}

