import Link from 'next/link';

const footerLinks = [
  {
    title: 'Shop',
    items: [
      { href: '/products?category=Women', label: 'Women' },
      { href: '/products?category=Men', label: 'Men' },
      { href: '/products?category=Performance', label: 'Performance' },
      { href: '/products', label: 'Accessories' },
    ],
  },
  {
    title: 'Company',
    items: [
      { href: '/story', label: 'Our Story' },
      { href: '/impact', label: 'Sustainability' },
      { href: '/careers', label: 'Careers' },
      { href: '/press', label: 'Press' },
    ],
  },
  {
    title: 'Help',
    items: [
      { href: '/support/shipping', label: 'Shipping' },
      { href: '/support/returns', label: 'Returns & Exchanges' },
      { href: '/support/faq', label: 'FAQ' },
      { href: '/support/contact', label: 'Contact Us' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-zinc-900 bg-zinc-950 text-zinc-400">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-4">
        <div className="space-y-4">
          <p className="text-lg font-semibold text-white">Meridian Atelier</p>
          <p className="text-sm text-zinc-400">
            Elevated essentials engineered for comfort, performance, and a modern wardrobe.
          </p>
        </div>
        {footerLinks.map((section) => (
          <div key={section.title} className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
              {section.title}
            </p>
            <ul className="space-y-2 text-sm">
              {section.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-zinc-900 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-xs text-zinc-600 md:flex-row">
          <p>© {new Date().getFullYear()} Meridian Atelier. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

