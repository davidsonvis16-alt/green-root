import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Users, MapPin, Sprout, Award } from 'lucide-react';

const farmers = [
  {
    name: 'Mary Wanjiku',
    farm: 'Wanjiku Family Farm',
    location: 'Limuru, Kiambu',
    specialty: 'Kale & Spinach',
    image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=400&q=80',
    years: 12,
  },
  {
    name: 'James Kipchoge',
    farm: 'Kipchoge Orchards',
    location: 'Nanyuki, Laikipia',
    specialty: 'Strawberries & Herbs',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80',
    years: 8,
  },
  {
    name: 'Grace Otieno',
    farm: 'Otieno Green Gardens',
    location: 'Kisii County',
    specialty: 'Passion Fruits',
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&q=80',
    years: 15,
  },
];

const stats = [
  { icon: Users, value: '40+', label: 'Partner Farmers' },
  { icon: MapPin, value: '12', label: 'Counties Covered' },
  { icon: Sprout, value: '200+', label: 'Varieties Grown' },
  { icon: Award, value: '6 yrs', label: 'In Business' },
];

const steps = [
  { step: '01', title: 'Harvested at Dawn', body: 'Our farmers pick produce in the early morning hours when nutrients and freshness are at their peak.' },
  { step: '02', title: 'Sorted & Packed', body: 'Each item is inspected, graded and packed carefully at our cold-chain facility in Limuru.' },
  { step: '03', title: 'Delivered by Noon', body: 'Our refrigerated vans leave by 8 AM. Orders placed before 10 AM arrive the same day.' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden grain">
        <Image
          src="https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?w=1400&q=80"
          alt="Farmers in the field"
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-leaf-900/65" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div>
            <span className="inline-block bg-earth-400/90 text-white text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
              Our Story
            </span>
            <h1 className="font-display text-5xl sm:text-6xl font-bold text-white mb-4">
              Rooted in the Land
            </h1>
            <p className="text-leaf-200 text-lg max-w-xl mx-auto">
              GreenRoots started with one farmer, one van, and a belief that Nairobi deserved better produce.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="bg-white rounded-2xl p-6 text-center border border-leaf-100 shadow-sm">
              <div className="w-12 h-12 bg-leaf-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon className="w-6 h-6 text-leaf-600" />
              </div>
              <p className="font-display text-3xl font-bold text-leaf-900 mb-1">{value}</p>
              <p className="text-earth-500 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="bg-leaf-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-display text-4xl font-bold text-leaf-900 mb-6">Why We Started GreenRoots</h2>
            <div className="space-y-4 text-earth-700 leading-relaxed">
              <p>
                In 2019, our founder Njeri Kamau grew frustrated buying wilted spinach from supermarkets that had travelled three days to get there. She drove up to Limuru, knocked on a farm gate, and bought directly. The difference was extraordinary.
              </p>
              <p>
                Today, GreenRoots connects over 40 smallholder farmers with households across Nairobi. We handle logistics, quality control and delivery — farmers focus on growing. Everyone wins.
              </p>
              <p>
                We pay our farmers 30% above market rate and ensure they have predictable income through our subscription model. Good food should be good for everyone in the chain.
              </p>
            </div>
            <Link href="/shop" className="btn-press inline-flex items-center gap-2 mt-8 bg-leaf-600 hover:bg-leaf-700 text-white font-semibold px-7 py-3.5 rounded-full transition-colors">
              Shop Our Produce <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="relative h-96 rounded-3xl overflow-hidden shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700&q=80"
              alt="Farm field"
              fill
              className="object-cover"
              sizes="50vw"
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <h2 className="font-display text-4xl font-bold text-leaf-900 mb-3">From Farm to Your Door</h2>
          <p className="text-earth-500 max-w-md mx-auto">Our process is fast, transparent and built for freshness.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map(s => (
            <div key={s.step} className="relative bg-white rounded-2xl p-8 border border-leaf-100 shadow-sm">
              <span className="font-display text-7xl font-bold text-leaf-100 absolute top-4 right-6 leading-none select-none">
                {s.step}
              </span>
              <h3 className="font-display text-xl font-bold text-leaf-900 mb-3 relative z-10">{s.title}</h3>
              <p className="text-earth-600 text-sm leading-relaxed relative z-10">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Meet the Farmers */}
      <section className="bg-earth-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-display text-4xl font-bold text-leaf-900 mb-3">Meet Our Farmers</h2>
            <p className="text-earth-500 max-w-md mx-auto">The people whose hands grow every item in your basket.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {farmers.map(f => (
              <div key={f.name} className="card-lift bg-white rounded-2xl overflow-hidden border border-earth-100 shadow-sm">
                <div className="relative h-56 overflow-hidden">
                  <Image src={f.image} alt={f.farm} fill className="object-cover" sizes="33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-leaf-900/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="font-display font-bold text-lg">{f.name}</p>
                    <p className="text-leaf-200 text-xs">{f.farm}</p>
                  </div>
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-earth-600">
                    <MapPin className="w-3.5 h-3.5 text-leaf-500" /> {f.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-earth-600">
                    <Sprout className="w-3.5 h-3.5 text-leaf-500" /> Specialises in {f.specialty}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-earth-600">
                    <Award className="w-3.5 h-3.5 text-leaf-500" /> {f.years} years farming
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}