import Link from "next/link";
import { Hero } from "@/components/hero";
import { CategoryShowcase } from "@/components/category-showcase";
import { ProductGrid } from "@/components/product-grid";
import { Newsletter } from "@/components/newsletter";
import { LookbookBanner } from "@/components/lookbook-banner";
import { products } from "@/data/products";

const featuredProducts = products.filter((product) => product.featured).slice(0, 6);
const essentials = products.filter((product) => product.categories.includes("Essentials") || product.badges?.includes("Essentials"));
const performance = products.filter((product) => product.categories.includes("Performance")).slice(0, 3);

export default function Home() {
  return (
    <div className="space-y-16">
      <Hero />

      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">Featured capsules</h2>
            <p className="text-sm text-zinc-400 sm:text-base">
              Architectural silhouettes and refined materials spotlighted for the season.
            </p>
          </div>
          <Link href="/products" className="hidden text-xs font-semibold uppercase tracking-[0.3em] text-white/70 sm:inline-flex">
            View all
          </Link>
        </div>
        <ProductGrid products={featuredProducts} />
      </section>

      <CategoryShowcase />

      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">Daily essentials</h2>
            <p className="text-sm text-zinc-400 sm:text-base">
              Base layers to build your wardrobe — soft touch fabrics with mindful tailoring.
            </p>
          </div>
          <Link href="/products?category=Essentials" className="hidden text-xs font-semibold uppercase tracking-[0.3em] text-white/70 sm:inline-flex">
            Shop essentials
          </Link>
        </div>
        <ProductGrid products={essentials.slice(0, 3)} />
      </section>

      <LookbookBanner />

      <section className="space-y-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">Performance edit</h2>
            <p className="max-w-xl text-sm text-zinc-400 sm:text-base">
              Engineered with bonded seams, four-way stretch, and temperature regulation to exceed the pace of your day.
            </p>
          </div>
          <Link href="/products?category=Performance" className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            Explore performance
          </Link>
        </div>
        <ProductGrid products={performance} />
      </section>

      <Newsletter />
    </div>
  );
}
