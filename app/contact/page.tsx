import Image from 'next/image';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';

const faqs = [
  { q: 'What time do you deliver?', a: 'We deliver between 8 AM and 4 PM. Orders placed before 10 AM qualify for same-day delivery.' },
  { q: 'What areas do you cover?', a: 'We currently cover all of Nairobi and parts of Kiambu. Enter your address at checkout to confirm.' },
  { q: 'Can I change or cancel my order?', a: 'Yes — contact us within 1 hour of placing your order and we\'ll sort it out at no charge.' },
  { q: 'How do I know the produce is fresh?', a: 'Everything is harvested the same morning it is delivered. We have a freshness guarantee — if you\'re not happy, we replace it free.' },
  { q: 'Do you offer subscription boxes?', a: 'Yes! Our Weekly Veggie Box and Tropical Fruit Basket are available as weekly subscriptions with 10% off.' },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-64 overflow-hidden grain">
        <Image
          src="https://images.unsplash.com/photo-1595855759920-86582396756a?w=1400&q=80"
          alt="Contact"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-leaf-900/60" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div>
            <h1 className="font-display text-5xl font-bold text-white mb-3">Get in Touch</h1>
            <p className="text-leaf-200">We&apos;re here from 7 AM to 7 PM, every day.</p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Form */}
        <div>
          <h2 className="font-display text-3xl font-bold text-leaf-900 mb-2">Send Us a Message</h2>
          <p className="text-earth-500 mb-8">We usually reply within 2 hours during business hours.</p>

          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-leaf-800 mb-1.5">First Name</label>
                <input
                  type="text"
                  placeholder="Jane"
                  className="w-full px-4 py-3 rounded-xl border border-leaf-200 bg-white text-leaf-900 placeholder-earth-300 focus:outline-none focus:ring-2 focus:ring-leaf-400 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-leaf-800 mb-1.5">Last Name</label>
                <input
                  type="text"
                  placeholder="Kamau"
                  className="w-full px-4 py-3 rounded-xl border border-leaf-200 bg-white text-leaf-900 placeholder-earth-300 focus:outline-none focus:ring-2 focus:ring-leaf-400 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-leaf-800 mb-1.5">Email Address</label>
              <input
                type="email"
                placeholder="jane@example.com"
                className="w-full px-4 py-3 rounded-xl border border-leaf-200 bg-white text-leaf-900 placeholder-earth-300 focus:outline-none focus:ring-2 focus:ring-leaf-400 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-leaf-800 mb-1.5">Subject</label>
              <select className="w-full px-4 py-3 rounded-xl border border-leaf-200 bg-white text-leaf-900 focus:outline-none focus:ring-2 focus:ring-leaf-400 text-sm">
                <option>Order enquiry</option>
                <option>Delivery issue</option>
                <option>Product quality</option>
                <option>Subscription</option>
                <option>Wholesale / bulk order</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-leaf-800 mb-1.5">Message</label>
              <textarea
                rows={5}
                placeholder="Tell us how we can help…"
                className="w-full px-4 py-3 rounded-xl border border-leaf-200 bg-white text-leaf-900 placeholder-earth-300 focus:outline-none focus:ring-2 focus:ring-leaf-400 text-sm resize-none"
              />
            </div>

            <button className="btn-press w-full bg-leaf-600 hover:bg-leaf-700 text-white font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2">
              <MessageCircle className="w-4 h-4" /> Send Message
            </button>
          </div>
        </div>

        {/* Contact Info + FAQ */}
        <div className="space-y-10">
          {/* Info cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: Phone, label: 'Call Us', value: '+254 700 123 456', sub: 'Mon–Sun, 7 AM – 7 PM' },
              { icon: Mail, label: 'Email Us', value: 'hello@greenroots.co.ke', sub: 'Reply within 2 hours' },
              { icon: MapPin, label: 'Visit Us', value: 'Westlands, Nairobi', sub: 'Open Mon–Sat 8 AM–5 PM' },
              { icon: Clock, label: 'Delivery Hours', value: '8 AM – 4 PM', sub: 'Same-day if ordered by 10 AM' },
            ].map(({ icon: Icon, label, value, sub }) => (
              <div key={label} className="bg-white rounded-2xl p-5 border border-leaf-100 shadow-sm flex gap-4 items-start">
                <div className="w-10 h-10 bg-leaf-100 rounded-xl flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-leaf-600" />
                </div>
                <div>
                  <p className="text-xs text-earth-400 font-medium uppercase tracking-wide mb-0.5">{label}</p>
                  <p className="font-semibold text-leaf-900 text-sm">{value}</p>
                  <p className="text-earth-400 text-xs">{sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* FAQs */}
          <div>
            <h3 className="font-display text-2xl font-bold text-leaf-900 mb-6">Frequently Asked Questions</h3>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details key={faq.q} className="group bg-white rounded-xl border border-leaf-100 shadow-sm">
                  <summary className="px-5 py-4 font-medium text-leaf-900 text-sm cursor-pointer list-none flex justify-between items-center gap-3">
                    {faq.q}
                    <span className="text-leaf-400 text-lg group-open:rotate-45 transition-transform origin-center shrink-0">+</span>
                  </summary>
                  <p className="px-5 pb-4 text-earth-600 text-sm leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}