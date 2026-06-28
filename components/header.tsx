'use client';
import Link from 'next/link';
import { ShoppingBasket, Leaf, Menu, X } from 'lucide-react';
import { useCart } from '../lib/cartStore';
import { useState } from 'react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/about', label: 'Our Farm' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-md border-b border-leaf-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 bg-leaf-600 rounded-full flex items-center justify-center group-hover:bg-leaf-700 transition-colors">
            <Leaf className="w-5 h-5 text-white" />
          </div>
          <span className="font-display text-xl font-bold text-leaf-800 tracking-tight">
            GreenRoots
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-earth-700 hover:text-leaf-700 transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Cart + mobile toggle */}
        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative p-2 hover:bg-leaf-50 rounded-full transition-colors btn-press">
            <ShoppingBasket className="w-6 h-6 text-leaf-700" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-earth-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
          <button
            className="md:hidden p-2 hover:bg-leaf-50 rounded-full transition-colors"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-leaf-100 bg-cream px-6 py-4 flex flex-col gap-4">
          {navLinks.map(l => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-base font-medium text-earth-700 hover:text-leaf-700 transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
