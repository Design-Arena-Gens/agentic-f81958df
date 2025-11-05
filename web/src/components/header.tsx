"use client";

import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '@/context/cart-context';

const navLinks = [
  { href: '/products?category=Women', label: 'Women' },
  { href: '/products?category=Men', label: 'Men' },
  { href: '/products?category=Performance', label: 'Performance' },
  { href: '/products', label: 'Shop All' },
];

export function Header() {
  const { itemCount, openCart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-xl font-semibold tracking-tight text-zinc-50">
          Meridian Atelier
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-200 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-4 md:flex">
          <Link href="/about" className="text-sm text-zinc-300 transition hover:text-white">
            About
          </Link>
          <Link href="/story" className="text-sm text-zinc-300 transition hover:text-white">
            Journal
          </Link>
          <button
            onClick={openCart}
            className="relative rounded-full bg-white/10 p-2 transition hover:bg-white/20"
            aria-label="Open cart"
          >
            <CartIcon />
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-semibold text-zinc-900">
                {itemCount}
              </span>
            )}
          </button>
        </div>
        <div className="md:hidden">
          <button
            className="rounded-full bg-white/10 p-2 transition hover:bg-white/20"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="border-t border-zinc-800 bg-zinc-950 md:hidden">
          <nav className="flex flex-col space-y-4 px-6 py-6 text-sm text-zinc-200">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition hover:text-white"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => {
                openCart();
                setIsMenuOpen(false);
              }}
              className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-200"
            >
              Cart ({itemCount})
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 text-white">
      <path
        fill="currentColor"
        d="M7.5 21.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm9 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM5.49 6l1.6 8h9.84l1.6-8H5.5Zm13.92-2 2.1 10.5a1 1 0 0 1-.98 1.2H7.07l.35 2h11.2a1 1 0 0 1 0 2H6.78a1 1 0 0 1-.98-.8l-2.5-12.5H2a1 1 0 0 1 0-2h3.3a1 1 0 0 1 .98.8L6.7 6h13.7Z"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 text-white">
      <path fill="currentColor" d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 text-white">
      <path
        fill="currentColor"
        d="M18.3 5.7a1 1 0 0 1 0 1.4L13.4 12l4.9 4.9a1 1 0 0 1-1.4 1.4L12 13.4l-4.9 4.9a1 1 0 0 1-1.4-1.4l4.9-4.9-4.9-4.9A1 1 0 0 1 7.1 5.7L12 10.6l4.9-4.9a1 1 0 0 1 1.4 0Z"
      />
    </svg>
  );
}

