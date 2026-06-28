import Link from 'next/link';
import { Leaf, Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-leaf-900 text-leaf-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-leaf-500 rounded-full flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-xl font-bold text-white">GreenRoots</span>
            </div>
            <p className="text-leaf-300 text-sm leading-relaxed">
              Farm-fresh produce delivered from Kenyan highlands direct to your kitchen.
            </p>
            <div className="flex gap-3 mt-5">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-leaf-800 rounded-full flex items-center justify-center hover:bg-leaf-600 transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-widest">Shop</h4>
            <ul className="space-y-2">
              {['Vegetables', 'Fruits', 'Herbs', 'Bundles', 'New Arrivals'].map(l => (
                <li key={l}>
                  <Link href="/shop" className="text-leaf-300 hover:text-white text-sm transition-colors">{l}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-widest">Company</h4>
            <ul className="space-y-2">
              {[['Our Farm', '/about'], ['How It Works', '/about'], ['Delivery Info', '/contact'], ['FAQs', '/contact']].map(([l, h]) => (
                <li key={l}>
                  <Link href={h} className="text-leaf-300 hover:text-white text-sm transition-colors">{l}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-widest">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-leaf-300">
                <MapPin className="w-4 h-4 text-leaf-400 shrink-0" />
                Westlands, Nairobi, Kenya
              </li>
              <li className="flex items-center gap-3 text-sm text-leaf-300">
                <Phone className="w-4 h-4 text-leaf-400 shrink-0" />
                +254 700 123 456
              </li>
              <li className="flex items-center gap-3 text-sm text-leaf-300">
                <Mail className="w-4 h-4 text-leaf-400 shrink-0" />
                hello@greenroots.co.ke
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-leaf-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-leaf-400 text-sm">© 2025 GreenRoots Market. All rights reserved.</p>
          <p className="text-leaf-500 text-xs">Grown with love. Delivered with care.</p>
        </div>
      </div>
    </footer>
  );
}