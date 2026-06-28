'use client';
import Image from 'next/image';
import { ShoppingBasket, MapPin } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../lib/cartStore';
import { useState } from 'react';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="card-lift bg-white rounded-2xl overflow-hidden border border-leaf-100 flex flex-col">
      <div className="relative h-52 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-leaf-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
            {product.badge}
          </span>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-earth-700 font-semibold text-sm px-4 py-1.5 rounded-full">Out of Stock</span>
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-display font-bold text-leaf-900 text-lg leading-tight">{product.name}</h3>
          <span className="text-leaf-700 font-bold text-lg ml-2 whitespace-nowrap">
            KES {product.price}
          </span>
        </div>
        <span className="text-earth-400 text-xs mb-2">per {product.unit}</span>

        <p className="text-earth-600 text-sm leading-relaxed flex-1 mb-3">{product.description}</p>

        <div className="flex items-center gap-1 text-xs text-earth-400 mb-4">
          <MapPin className="w-3 h-3" />
          {product.origin}
        </div>

        <button
          onClick={handleAdd}
          disabled={!product.inStock}
          className={`btn-press w-full py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all
            ${added
              ? 'bg-leaf-500 text-white'
              : product.inStock
                ? 'bg-leaf-600 hover:bg-leaf-700 text-white'
                : 'bg-leaf-100 text-leaf-400 cursor-not-allowed'
            }`}
        >
          <ShoppingBasket className="w-4 h-4" />
          {added ? 'Added!' : 'Add to Basket'}
        </button>
      </div>
    </div>
  );
}
