'use client';
import { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import ProductCard from '../../components/productCard';
import { products } from '../../lib/products';
import { Product } from '../../types';

const categories: { value: Product['category'] | 'all'; label: string }[] = [
  { value: 'all', label: 'All Products' },
  { value: 'vegetable', label: 'Vegetables' },
  { value: 'fruit', label: 'Fruits' },
  { value: 'herb', label: 'Herbs' },
  { value: 'bundle', label: 'Bundles' },
];

const sortOptions = [
  { value: 'default', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name A–Z' },
];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState<Product['category'] | 'all'>('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');
  const [inStockOnly, setInStockOnly] = useState(false);

  let filtered = products.filter(p => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchStock = inStockOnly ? p.inStock : true;
    return matchCat && matchSearch && matchStock;
  });

  if (sort === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === 'name-asc') filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="mb-10">
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-leaf-900 mb-3">Our Produce</h1>
        <p className="text-earth-500 text-lg">
          {filtered.length} item{filtered.length !== 1 ? 's' : ''} available
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col lg:flex-row gap-4 mb-8">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-earth-400" />
          <input
            type="text"
            placeholder="Search vegetables, fruits…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-leaf-200 bg-white text-leaf-900 placeholder-earth-400 focus:outline-none focus:ring-2 focus:ring-leaf-400 text-sm"
          />
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-earth-500" />
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="border border-leaf-200 rounded-xl px-4 py-3 text-sm text-leaf-900 bg-white focus:outline-none focus:ring-2 focus:ring-leaf-400"
          >
            {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        {/* In Stock Toggle */}
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <div
            onClick={() => setInStockOnly(!inStockOnly)}
            className={`w-11 h-6 rounded-full transition-colors relative ${inStockOnly ? 'bg-leaf-600' : 'bg-leaf-200'}`}
          >
            <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${inStockOnly ? 'translate-x-5' : ''}`} />
          </div>
          <span className="text-sm text-earth-600">In stock only</span>
        </label>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 flex-wrap mb-10">
        {categories.map(cat => (
          <button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            className={`btn-press px-5 py-2 rounded-full text-sm font-medium transition-all border
              ${activeCategory === cat.value
                ? 'bg-leaf-600 text-white border-leaf-600 shadow-md'
                : 'bg-white text-earth-600 border-leaf-200 hover:border-leaf-400 hover:text-leaf-700'
              }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-earth-400 text-lg mb-2">No products found.</p>
          <button onClick={() => { setSearch(''); setActiveCategory('all'); setInStockOnly(false); }} className="text-leaf-600 text-sm underline">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
