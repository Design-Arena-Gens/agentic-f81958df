import Link from "next/link";
import { ProductGrid } from "@/components/product-grid";
import { products } from "@/data/products";

type ProductsPageProps = {
  searchParams?: {
    category?: string;
    q?: string;
  };
};

const allCategories = Array.from(
  new Set(products.flatMap((product) => product.categories.map((category) => category))),
).sort();

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  const activeCategory = searchParams?.category?.trim();
  const query = searchParams?.q?.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesCategory = activeCategory ? product.categories.includes(activeCategory) : true;
    const matchesQuery = query
      ? product.name.toLowerCase().includes(query) || product.description.toLowerCase().includes(query)
      : true;
    return matchesCategory && matchesQuery;
  });

  if (!filtered.length && (activeCategory || query)) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <h1 className="text-3xl font-semibold text-white">No results found</h1>
        <p className="mt-3 max-w-md text-sm text-zinc-400">
          We couldn&apos;t find any pieces that match your filters. Explore another category or reset your search.
        </p>
        <div className="mt-6 flex gap-3">
          <Link href="/products" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-zinc-900">
            Reset filters
          </Link>
          <Link href="/" className="rounded-full border border-white/20 px-5 py-3 text-sm text-white">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <header className="space-y-4">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">Collection</span>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <h1 className="text-3xl font-semibold text-white sm:text-4xl">Shop all apparel</h1>
            <p className="max-w-2xl text-sm text-zinc-400 sm:text-base">
              Meridian Atelier reimagines modern uniforms through tactile materials, movement-first tailoring, and minimal palettes.
            </p>
          </div>
          <div className="flex gap-2 overflow-x-auto rounded-full border border-white/10 bg-white/5 p-1 text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
            <FilterPill href="/products" isActive={!activeCategory}>
              All
            </FilterPill>
            {allCategories.map((category) => (
              <FilterPill key={category} href={`/products?category=${encodeURIComponent(category)}`} isActive={category === activeCategory}>
                {category}
              </FilterPill>
            ))}
          </div>
        </div>
      </header>

      <ProductGrid products={filtered} />
    </div>
  );
}

function FilterPill({
  href,
  children,
  isActive,
}: {
  href: string;
  children: React.ReactNode;
  isActive: boolean;
}) {
  return (
    <Link
      href={href}
      className={`whitespace-nowrap rounded-full px-4 py-2 transition ${
        isActive ? "bg-white text-zinc-950" : "text-white/60 hover:bg-white/10 hover:text-white"
      }`}
    >
      {children}
    </Link>
  );
}
