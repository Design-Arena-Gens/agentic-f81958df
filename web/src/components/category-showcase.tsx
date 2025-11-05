import Link from 'next/link';

const categories = [
  {
    name: 'Studio Essentials',
    href: '/products?category=Women',
    description: 'Sculpted separates with breathable stretch for daily movement.',
    background:
      "bg-[url('https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80')]",
  },
  {
    name: 'City Outerwear',
    href: '/products?category=Outerwear',
    description: 'Weather-ready shells layered with premium insulation and smart tailoring.',
    background:
      "bg-[url('https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80')]",
  },
  {
    name: 'Performance Edit',
    href: '/products?category=Performance',
    description: 'Ultralight fabrics with technical finishes for endurance and recovery.',
    background:
      "bg-[url('https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=800&q=80')]",
  },
];

export function CategoryShowcase() {
  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-3">
        <h2 className="text-2xl font-semibold text-white sm:text-3xl">Curated for every moment</h2>
        <p className="max-w-2xl text-sm text-zinc-400 sm:text-base">
          Explore considered capsules designed to balance city life, active pursuits, and effortless downtime.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.name}
            href={category.href}
            className={`group relative flex min-h-[280px] items-end overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 p-6 ${category.background}`}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 transition duration-500 group-hover:from-black/60" />
            <div className="relative space-y-3 text-white">
              <p className="text-lg font-semibold">{category.name}</p>
              <p className="text-sm text-white/80">{category.description}</p>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                Shop the edit
                <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3 w-3" fill="currentColor">
                  <path d="m6.2 3.5 4.8 4.8-4.8 4.8-1.4-1.4L8.2 8l-3.4-3.4 1.4-1.4Z" />
                </svg>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

