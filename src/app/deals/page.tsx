'use client';

import { useState, useEffect } from 'react';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/data';
import { Zap, Clock, Tag, Truck, ArrowRight } from 'lucide-react';
import { calculateDiscount, formatPrice } from '@/lib/utils';

export default function DealsPage() {
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 });

  // Countdown timer for flash sale
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const dealsProducts = products.filter((p) => p.originalPrice);
  const flashSaleProducts = dealsProducts.slice(0, 4);
  const allDeals = dealsProducts;
  const freeShippingProducts = products.filter((p) => p.price > 100);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="container-custom py-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-6 h-6 text-yellow-300" />
                <span className="text-yellow-300 font-bold uppercase tracking-wide text-sm">Flash Sale</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold">Today's Best Deals</h1>
              <p className="text-primary-200 mt-1">Don't miss out on these incredible savings</p>
            </div>

            {/* Countdown Timer */}
            <div className="bg-white bg-opacity-10 backdrop-blur rounded-xl p-4 border border-white border-opacity-20">
              <p className="text-primary-200 text-xs uppercase tracking-wide mb-2 text-center">Sale ends in</p>
              <div className="flex items-center gap-2">
                {[
                  { value: timeLeft.hours, label: 'HH' },
                  { value: timeLeft.minutes, label: 'MM' },
                  { value: timeLeft.seconds, label: 'SS' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="bg-white bg-opacity-20 rounded-lg w-14 h-14 flex flex-col items-center justify-center">
                      <span className="text-2xl font-bold">{pad(item.value)}</span>
                      <span className="text-xs text-primary-200">{item.label}</span>
                    </div>
                    {i < 2 && <span className="text-xl font-bold text-primary-200">:</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom py-10 space-y-14">

        {/* Flash Sale Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="bg-red-100 text-red-600 p-1.5 rounded-lg">
                <Zap className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">⚡ Flash Sale</h2>
              <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full animate-pulse">LIVE</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <Clock className="w-4 h-4" />
              <span>Limited time only</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {flashSaleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Promo Banner Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-6 text-white flex flex-col justify-between min-h-[160px]">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Truck className="w-5 h-5 text-blue-200" />
                <span className="text-blue-200 text-sm font-semibold">FREE SHIPPING</span>
              </div>
              <h3 className="text-xl font-bold">On all orders over $100</h3>
            </div>
            <p className="text-blue-200 text-sm mt-3">No minimum purchase required on selected items</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl p-6 text-white flex flex-col justify-between min-h-[160px]">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Tag className="w-5 h-5 text-purple-200" />
                <span className="text-purple-200 text-sm font-semibold">BUNDLE OFFER</span>
              </div>
              <h3 className="text-xl font-bold">Buy 2, Get 15% Off</h3>
            </div>
            <p className="text-purple-200 text-sm mt-3">Mix and match from any category</p>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-700 rounded-2xl p-6 text-white flex flex-col justify-between min-h-[160px]">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-orange-200" />
                <span className="text-orange-200 text-sm font-semibold">NEW MEMBER</span>
              </div>
              <h3 className="text-xl font-bold">Extra 10% Off Your First Order</h3>
            </div>
            <p className="text-orange-200 text-sm mt-3">Use code: WELCOME10 at checkout</p>
          </div>
        </div>

        {/* All Deals */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="bg-green-100 text-green-600 p-1.5 rounded-lg">
                <Tag className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">All Deals</h2>
              <span className="text-sm text-gray-500">({allDeals.length} products)</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {allDeals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Savings Summary */}
        <div className="bg-white rounded-2xl border p-8">
          <h3 className="text-lg font-bold text-gray-900 mb-6 text-center">💰 Your Potential Savings</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-2xl font-bold text-primary-600">
                {dealsProducts.length}
              </p>
              <p className="text-sm text-gray-500 mt-1">Products on Sale</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-2xl font-bold text-green-600">
                {formatPrice(
                  dealsProducts.reduce((sum, p) => sum + (p.originalPrice! - p.price), 0)
                )}
              </p>
              <p className="text-sm text-gray-500 mt-1">Total Savings Available</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-2xl font-bold text-blue-600">
                {Math.round(
                  dealsProducts.reduce((sum, p) => sum + calculateDiscount(p.originalPrice!, p.price), 0) / dealsProducts.length
                )}%
              </p>
              <p className="text-sm text-gray-500 mt-1">Avg. Discount</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-2xl font-bold text-purple-600">
                {freeShippingProducts.length}
              </p>
              <p className="text-sm text-gray-500 mt-1">Free Shipping Items</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}