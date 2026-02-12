'use client';

import Link from 'next/link';
import { products, categories } from '@/lib/data';
import { Cpu, Shirt, Dumbbell, Home, ArrowRight, Star } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { useState } from 'react';

const categoryMeta: Record<string, { icon: React.ReactNode; description: string; color: string; bg: string }> = {
  Electronics: {
    icon: <Cpu className="w-8 h-8" />,
    description: 'Latest gadgets, devices, and tech accessories',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  Fashion: {
    icon: <Shirt className="w-8 h-8" />,
    description: 'Trendy clothing, accessories, and style essentials',
    color: 'text-pink-600',
    bg: 'bg-pink-50',
  },
  Sports: {
    icon: <Dumbbell className="w-8 h-8" />,
    description: 'High-performance gear for active lifestyles',
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  Home: {
    icon: <Home className="w-8 h-8" />,
    description: 'Modern furniture and home decor essentials',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
  },
};

export default function CategoriesPage() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const cats = categories.filter((c) => c !== 'All');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container-custom py-8">
          <h1 className="text-3xl font-bold text-gray-900">Categories</h1>
          <p className="text-gray-500 mt-1">Explore products by category</p>
        </div>
      </div>

      <div className="container-custom py-10">
        {/* Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {cats.map((cat) => {
            const meta = categoryMeta[cat];
            const count = products.filter((p) => p.category === cat).length;
            const topRated = products
              .filter((p) => p.category === cat)
              .sort((a, b) => b.rating - a.rating)[0];

            return (
              <div
                key={cat}
                className="bg-white rounded-2xl shadow-sm border overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setExpandedCategory(expandedCategory === cat ? null : cat)}
              >
                {/* Card Top */}
                <div className={`${meta.bg} p-6 flex items-center justify-between`}>
                  <div className={`${meta.color}`}>{meta.icon}</div>
                  <span className="text-xs font-semibold bg-white text-gray-700 px-2 py-1 rounded-full shadow-sm">
                    {count} items
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900">{cat}</h3>
                  <p className="text-sm text-gray-500 mt-1">{meta.description}</p>

                  {/* Top rated in this category */}
                  {topRated && (
                    <div className="mt-4 pt-4 border-t flex items-center gap-2">
                      <span className="text-xs text-gray-400">Top rated:</span>
                      <span className="text-xs font-medium text-gray-700 truncate">{topRated.name}</span>
                      <span className="text-xs text-yellow-500 flex items-center gap-0.5 ml-auto">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        {topRated.rating}
                      </span>
                    </div>
                  )}

                  {/* Browse Link */}
                  <Link
                    href={`/products`}
                    onClick={(e) => e.stopPropagation()}
                    className="mt-4 flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors"
                  >
                    Browse {cat} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Expanded Category Products */}
        {cats.map((cat) => {
          const catProducts = products.filter((p) => p.category === cat);
          const meta = categoryMeta[cat];
          return (
            <div key={cat} className="mb-14">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className={`${meta.bg} p-2 rounded-lg ${meta.color}`}>{meta.icon}</div>
                  <h2 className="text-2xl font-bold text-gray-900">{cat}</h2>
                  <span className="text-sm text-gray-400">({catProducts.length} products)</span>
                </div>
                <Link href="/products" className="text-sm font-semibold text-primary-600 hover:underline">
                  View All →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {catProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}