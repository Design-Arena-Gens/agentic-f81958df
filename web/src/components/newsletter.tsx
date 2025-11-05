"use client";

import { FormEvent, useState } from 'react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('success');
    setEmail('');
  }

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black px-8 py-14">
      <div className="absolute inset-y-0 right-16 hidden w-40 rounded-full bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.28),_rgba(15,16,30,0.1))] blur-3xl md:block" />
      <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            Early access
          </span>
          <h3 className="text-2xl font-semibold text-white sm:text-3xl">
            Join the Meridian List for capsule previews & private releases.
          </h3>
          <p className="text-sm text-zinc-400 sm:text-base">
            Receive tailored drop alerts, styling sessions, and invitations to in-person events. No noise, just thoughtful curation.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-3 text-sm">
          <div className="flex gap-3 rounded-full border border-white/10 bg-white/5 p-1">
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-full bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none"
            />
            <button
              type="submit"
              className="flex-shrink-0 rounded-full bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-zinc-900 transition hover:bg-zinc-200"
            >
              Sign up
            </button>
          </div>
          {status === 'success' ? (
            <p className="text-xs text-emerald-400">Welcome aboard — watch for your first drop soon.</p>
          ) : (
            <p className="text-xs text-zinc-500">We respect your inbox. Unsubscribe anytime.</p>
          )}
        </form>
      </div>
    </section>
  );
}

