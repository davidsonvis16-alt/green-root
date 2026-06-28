import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Truck, Leaf, ShieldCheck, Star } from 'lucide-react';
import ProductCard from '../components/productCard';
import { getFeatured } from '../lib/products';

const heroes = [
  {
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1400&q=80',
    tag: 'Straight from the farm',
    title: 'Fresh from the\nHighlands',
    sub: 'Hand-picked vegetables and fruits delivered to your door every morning.',
  },
];

const categories = [
  {
    label: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80',
    href: '/shop?cat=vegetable',
    color: 'from-leaf-600/70',
  },
  {
    label: 'Fruits',
    image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=600&q=80',
    href: '/shop?cat=fruit',
    color: 'from-earth-600/70',
  },
  {
    label: 'Herbs',
    image: 'https://images.unsplash.com/photo-1618375569909-3c8616cf7733?w=600&q=80',
    href: '/shop?cat=herb',
    color: 'from-leaf-800/70',
  },
  {
    label: 'Bundles',
    image: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=600&q=80',
    href: '/shop?cat=bundle',
    color: 'from-earth-700/70',
  },
];

const perks = [
  { icon: Truck, title: 'Same-Day Delivery', body: 'Order before 10 AM and get your produce by 4 PM.' },
  { icon: Leaf, title: '100% Farm Fresh', body: 'Sourced directly from farms in the Kenyan highlands.' },
  { icon: ShieldCheck, title: 'Quality Guarantee', body: 'Not happy? We replace or refund. No questions asked.' },
  { icon: Star, title: 'Seasonal Picks', body: 'We rotate stock with the seasons for peak flavour.' },
];

const testimonials = [
  { name: 'Amara N.', location: 'Kilimani', text: 'The kale and carrots are so fresh I can taste the soil. Never going back to supermarkets.', rating: 5 },
  { name: 'James O.', location: 'Westlands', text: 'The weekly veggie box saves me so much time. Everything is perfectly packed.', rating: 5 },
  { name: 'Fatuma K.', location: 'Karen', text: 'Those Alphonso mangoes were the best I have had in years. Absolutely incredible.', rating: 5 },
];

export default function HomePage() {
  const featured = getFeatured();

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative h-[88vh] min-h-[560px] overflow-hidden grain">
        <Image
          src={heroes[0].image}
          alt="Farm fresh produce"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-leaf-900/80 via-leaf-900/50 to-transparent" />
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="inline-block bg-earth-400/90 text-white text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5 animate-fade-in">
              {heroes[0].tag}
            </span>
            <h1 className="font-display text-5xl sm:text-7xl font-bold text-white leading-tight mb-6 animate-fade-up whitespace-pre-line">
              {heroes[0].title}
            </h1>
            <p className="text-leaf-100 text-lg max-w-md mb-8 animate-fade-up stagger-2">
              {heroes[0].sub}
            </p>
            <div className="flex gap-4 flex-wrap animate-fade-up stagger-3">
              <Link
                href="/shop"
                className="btn-press inline-flex items-center gap-2 bg-leaf-500 hover:bg-leaf-400 text-white font-semibold px-7 py-3.5 rounded-full transition-colors shadow-lg"
              >
                Shop Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/about"
                className="btn-press inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-semibold px-7 py-3.5 rounded-full backdrop-blur-sm transition-colors border border-white/30"
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CATEGORY TILES ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl font-bold text-leaf-900 mb-3">Browse by Category</h2>
          <p className="text-earth-500 max-w-md mx-auto">Everything grown with care, harvested at the right time.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link key={cat.label} href={cat.href} className="card-lift group relative h-48 rounded-2xl overflow-hidden">
              <Image src={cat.image} alt={cat.label} fill className="object-cover transition-transform duration-500 group-hover:scale-110" sizes="25vw" />
              <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} to-transparent`} />
              <span className="absolute bottom-4 left-4 font-display text-white text-xl font-bold">{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="bg-leaf-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-display text-4xl font-bold text-leaf-900 mb-2">Today&apos;s Picks</h2>
              <p className="text-earth-500">Handpicked by our team this morning.</p>
            </div>
            <Link href="/shop" className="hidden sm:inline-flex items-center gap-2 text-leaf-700 font-semibold hover:text-leaf-900 transition-colors">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
          <div className="text-center mt-10 sm:hidden">
            <Link href="/shop" className="btn-press inline-flex items-center gap-2 bg-leaf-600 text-white font-semibold px-6 py-3 rounded-full">
              View all products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FARM BANNER ── */}
      <section className="relative h-80 overflow-hidden grain">
        <Image
          src="https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?w=1400&q=80"
          alt="Farmers in the field"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-leaf-900/60" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">From Farm to Your Table</h2>
            <p className="text-leaf-200 text-lg max-w-xl mx-auto mb-6">We partner with over 40 small-scale farmers across Kenya.</p>
            <Link href="/about" className="btn-press inline-flex items-center gap-2 bg-earth-400 hover:bg-earth-500 text-white font-semibold px-7 py-3 rounded-full transition-colors">
              Meet Our Farmers <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── PERKS ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {perks.map(({ icon: Icon, title, body }) => (
            <div key={title} className="flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-leaf-100 shadow-sm">
              <div className="w-14 h-14 bg-leaf-100 rounded-2xl flex items-center justify-center mb-4">
                <Icon className="w-7 h-7 text-leaf-600" />
              </div>
              <h3 className="font-semibold text-leaf-900 mb-2">{title}</h3>
              <p className="text-earth-500 text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-earth-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold text-leaf-900 mb-3">What Our Customers Say</h2>
            <p className="text-earth-500">Real reviews from real kitchens across Nairobi.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 border border-earth-100 shadow-sm">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-earth-400 fill-earth-400" />
                  ))}
                </div>
                <p className="text-earth-700 text-sm leading-relaxed mb-5 italic">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <p className="font-semibold text-leaf-900 text-sm">{t.name}</p>
                  <p className="text-earth-400 text-xs">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-leaf-700 rounded-3xl p-10 sm:p-16 text-center relative overflow-hidden grain">
          <div className="absolute top-0 right-0 w-64 h-64 bg-leaf-500/30 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3">Get Weekly Harvest Updates</h2>
            <p className="text-leaf-200 mb-8 max-w-md mx-auto">Be the first to know what&apos;s in season. Plus, get 10% off your first order.</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-5 py-3 rounded-full bg-white/15 text-white placeholder-leaf-300 border border-white/30 focus:outline-none focus:border-white backdrop-blur-sm"
              />
              <button className="btn-press bg-earth-400 hover:bg-earth-500 text-white font-semibold px-7 py-3 rounded-full transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
