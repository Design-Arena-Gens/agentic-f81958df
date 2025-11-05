import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-black px-8 py-20">
      <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.08),_transparent_60%)] md:block" />
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col gap-10 md:flex-row md:items-center">
        <div className="flex-1 space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
            Capsule 07 • Solstice
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
            Tailored luxury meets technical performance.
          </h1>
          <p className="max-w-xl text-base text-zinc-300 sm:text-lg">
            Discover sculpted silhouettes, breathable layers, and thoughtful details designed to move with you from studio to street.
          </p>
          <div className="flex flex-wrap gap-4 text-sm font-semibold">
            <Link
              href="/products"
              className="rounded-full bg-white px-5 py-3 text-zinc-950 transition hover:bg-zinc-200"
            >
              Shop the collection
            </Link>
            <Link
              href="/story"
              className="rounded-full border border-white/20 px-5 py-3 text-white transition hover:border-white/40"
            >
              Explore the lookbook
            </Link>
          </div>
        </div>
        <div className="hidden flex-1 md:block">
          <div className="relative mx-auto h-[420px] max-w-sm overflow-hidden rounded-[2.5rem] border border-white/10">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,_rgba(255,255,255,0.25)_0%,_rgba(255,255,255,0.03)_60%)]" />
            <div className="absolute bottom-8 left-1/2 z-10 w-[260px] -translate-x-1/2 rounded-2xl bg-white/90 p-5 text-sm text-zinc-800 shadow-2xl backdrop-blur">
              <p className="font-semibold">Editor&apos;s Pick</p>
              <p className="mt-1 text-xs text-zinc-500">The AeroFlex Hoodie engineered with recycled microfleece and water-resistant shell.</p>
            </div>
            <div className="absolute inset-x-0 top-8 flex justify-center">
              <div className="h-[320px] w-[220px] rounded-full bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.7),_rgba(255,255,255,0.05))] opacity-80" />
            </div>
            <div className="absolute left-1/2 top-0 h-full w-[260px] -translate-x-1/2 rounded-[2.5rem] bg-[url('https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=560&q=80')] bg-cover bg-center" />
          </div>
        </div>
      </div>
    </section>
  );
}

