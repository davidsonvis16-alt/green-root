'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Plus, Minus, ShoppingBasket, ArrowLeft, ArrowRight } from 'lucide-react';
import { useCart } from '../../lib/cartStore';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-leaf-100 rounded-full mb-6">
          <ShoppingBasket className="w-10 h-10 text-leaf-500" />
        </div>
        <h1 className="font-display text-3xl font-bold text-leaf-900 mb-3">Your basket is empty</h1>
        <p className="text-earth-500 mb-8">Looks like you haven&apos;t added anything yet.</p>
        <Link href="/shop" className="btn-press inline-flex items-center gap-2 bg-leaf-600 hover:bg-leaf-700 text-white font-semibold px-7 py-3.5 rounded-full transition-colors">
          <ArrowLeft className="w-4 h-4" /> Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display text-4xl font-bold text-leaf-900 mb-10">Your Basket</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Items list */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div key={item.id} className="flex gap-4 bg-white rounded-2xl p-4 border border-leaf-100 shadow-sm">
              <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0">
                <Image src={item.image} alt={item.name} fill className="object-cover" sizes="96px" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold text-leaf-900 text-base truncate">{item.name}</h3>
                <p className="text-earth-400 text-xs mb-3">per {item.unit} · {item.origin}</p>
                <div className="flex items-center justify-between">
                  {/* Qty controls */}
                  <div className="flex items-center gap-2 bg-leaf-50 rounded-full px-2 py-1">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-leaf-100 transition-colors btn-press">
                      <Minus className="w-3 h-3 text-leaf-700" />
                    </button>
                    <span className="text-leaf-900 font-semibold text-sm w-5 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-leaf-100 transition-colors btn-press">
                      <Plus className="w-3 h-3 text-leaf-700" />
                    </button>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-leaf-800">KES {item.price * item.quantity}</span>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 transition-colors btn-press">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center pt-2">
            <Link href="/shop" className="inline-flex items-center gap-2 text-leaf-600 text-sm font-medium hover:text-leaf-800 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Continue Shopping
            </Link>
            <button onClick={clearCart} className="text-red-400 hover:text-red-600 text-sm font-medium transition-colors">
              Clear basket
            </button>
          </div>
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-leaf-100 shadow-sm p-6 sticky top-24">
            <h2 className="font-display text-xl font-bold text-leaf-900 mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6">
              {items.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-earth-600 truncate mr-4">{item.name} × {item.quantity}</span>
                  <span className="text-leaf-800 font-medium whitespace-nowrap">KES {item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-leaf-100 pt-4 mb-6 space-y-2">
              <div className="flex justify-between text-sm text-earth-500">
                <span>Subtotal</span><span>KES {total}</span>
              </div>
              <div className="flex justify-between text-sm text-earth-500">
                <span>Delivery</span><span className="text-leaf-600 font-medium">FREE</span>
              </div>
              <div className="flex justify-between font-bold text-leaf-900 text-lg pt-2 border-t border-leaf-100">
                <span>Total</span><span>KES {total}</span>
              </div>
            </div>

            <button className="btn-press w-full bg-leaf-600 hover:bg-leaf-700 text-white font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 mb-3">
              Checkout <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-center text-xs text-earth-400">Secure checkout · Same-day delivery available</p>
          </div>
        </div>
      </div>
    </div>
  );
}
