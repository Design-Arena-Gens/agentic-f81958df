import Link from 'next/link';

export function LookbookBanner() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900">
      <div className="grid md:grid-cols-2">
        <div className="relative order-2 min-h-[340px] md:order-1">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/20 to-transparent" />
        </div>
        <div className="order-1 flex flex-col justify-center gap-5 px-8 py-14 md:order-2 md:px-12">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">Lookbook 07</span>
          <h3 className="text-3xl font-semibold text-white">Northern Light Capsule</h3>
          <p className="max-w-md text-sm text-zinc-400 sm:text-base">
            Hypersoft merino layers, water-shedding shells, and luminous metallic trims inspired by endless twilight.
          </p>
          <div className="flex gap-4 text-sm">
            <Link href="/story" className="rounded-full bg-white px-5 py-3 font-semibold text-zinc-900">
              View editorial
            </Link>
            <Link href="/products?category=Outerwear" className="rounded-full border border-white/20 px-5 py-3 text-white">
              Shop outerwear
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

