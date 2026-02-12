'use client';

import Link from 'next/link';
import { ArrowRight, Zap, Shield, Truck } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-primary-50 via-white to-primary-100 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary-300 rounded-full opacity-20 blur-3xl"></div>
      </div>

      <div className="container-custom relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center py-16 md:py-24">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-block">
              <span className="bg-primary-100 text-primary-700 text-sm font-semibold px-4 py-2 rounded-full">
                🎉 New Arrivals Available
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Discover Premium Products for Your
              <span className="text-primary-600"> Lifestyle</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 max-w-xl">
              Shop the latest collections in electronics, fashion, sports, and home. Quality products, unbeatable prices.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="btn btn-primary flex items-center justify-center space-x-2 group"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/deals"
                className="btn btn-outline flex items-center justify-center space-x-2"
              >
                <Zap className="w-5 h-5" />
                <span>View Deals</span>
              </Link>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-start space-x-3">
                <div className="bg-primary-100 p-2 rounded-lg">
                  <Truck className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Free Shipping</h3>
                  <p className="text-sm text-gray-600">On orders over $100</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-primary-100 p-2 rounded-lg">
                  <Shield className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Secure Payment</h3>
                  <p className="text-sm text-gray-600">100% protected</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-primary-100 p-2 rounded-lg">
                  <Zap className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Fast Delivery</h3>
                  <p className="text-sm text-gray-600">2-3 business days</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Image Grid */}
          <div className="relative lg:h-[600px] hidden lg:block">
            <div className="grid grid-cols-2 gap-4 h-full">
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl h-64 flex items-center justify-center shadow-xl transform hover:scale-105 transition-transform duration-300">
                  <div className="text-white text-center p-6">
                    <div className="text-5xl font-bold mb-2">50%</div>
                    <div className="text-lg">Summer Sale</div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex-1 flex items-center justify-center shadow-xl transform hover:scale-105 transition-transform duration-300">
                  <div className="text-white text-center p-6">
                    <div className="text-4xl font-bold mb-2">New</div>
                    <div className="text-lg">Collection</div>
                  </div>
                </div>
              </div>
              <div className="space-y-4 pt-12">
                <div className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex-1 flex items-center justify-center shadow-xl transform hover:scale-105 transition-transform duration-300">
                  <div className="text-white text-center p-6">
                    <div className="text-4xl font-bold mb-2">Free</div>
                    <div className="text-lg">Shipping</div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl h-64 flex items-center justify-center shadow-xl transform hover:scale-105 transition-transform duration-300">
                  <div className="text-white text-center p-6">
                    <div className="text-5xl font-bold mb-2">24/7</div>
                    <div className="text-lg">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}