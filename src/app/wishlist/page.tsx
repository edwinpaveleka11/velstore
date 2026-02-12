'use client';

import { useStore } from '@/store/useStore';
import { products } from '@/lib/data';
import { Heart, Trash2, ShoppingCart, ArrowLeft } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';
import Image from 'next/image';
import { formatPrice } from '@/lib/utils';

export default function WishlistPage() {
  const wishlist = useStore((state) => state.wishlist);
  const removeFromWishlist = useStore((state) => state.removeFromWishlist);
  const addToCart = useStore((state) => state.addToCart);
  const setIsCartOpen = useStore((state) => state.setIsCartOpen);

  // Map wishlist IDs to full product objects
  const wishlistProducts = wishlist
    .map((item) => products.find((p) => p.id === item.productId))
    .filter(Boolean) as typeof products;

  const handleAddAllToCart = () => {
    wishlistProducts.forEach((product) => {
      addToCart(product, 1);
    });
    setIsCartOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container-custom py-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Heart className="w-6 h-6 text-red-500 fill-red-500" />
                <h1 className="text-3xl font-bold text-gray-900">Wishlist</h1>
              </div>
              <p className="text-gray-500">
                {wishlistProducts.length} {wishlistProducts.length === 1 ? 'item' : 'items'} saved
              </p>
            </div>
            {wishlistProducts.length > 0 && (
              <button
                onClick={handleAddAllToCart}
                className="btn btn-primary flex items-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Add All to Cart
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="container-custom py-10">
        {wishlistProducts.length === 0 ? (
          /* Empty State */
          <div className="max-w-md mx-auto text-center py-20">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-12 h-12 text-gray-300" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
            <p className="text-gray-500 mb-6">
              Save your favorite products here by clicking the heart icon on any product card.
            </p>
            <Link href="/products" className="btn btn-primary inline-flex">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Wishlist Items - Table style on desktop, cards on mobile */}
            <div className="flex-1">
              <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
                {/* Table Header - Desktop only */}
                <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_auto] gap-4 px-6 py-3 bg-gray-50 border-b text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  <span>Product</span>
                  <span>Price</span>
                  <span>Rating</span>
                  <span className="w-24"></span>
                </div>

                {/* Items */}
                <div className="divide-y">
                  {wishlistProducts.map((product) => (
                    <div key={product.id} className="p-4 md:px-6 md:py-4">
                      {/* Mobile Layout */}
                      <div className="md:hidden flex gap-4">
                        <Link href={`/product/${product.id}`} className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                          <Image src={product.image} alt={product.name} width={80} height={80} className="object-cover w-full h-full" />
                        </Link>
                        <div className="flex-1 min-w-0">
                          <Link href={`/product/${product.id}`} className="font-semibold text-gray-900 hover:text-primary-600 transition-colors truncate block">
                            {product.name}
                          </Link>
                          <p className="text-xs text-gray-500">{product.category}</p>
                          <p className="font-bold text-primary-600 mt-1">{formatPrice(product.price)}</p>
                          <div className="flex items-center gap-3 mt-2">
                            <button
                              onClick={() => {
                                addToCart(product, 1);
                                setIsCartOpen(true);
                              }}
                              className="text-xs font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-1"
                            >
                              <ShoppingCart className="w-3.5 h-3.5" /> Add to Cart
                            </button>
                            <button
                              onClick={() => removeFromWishlist(product.id)}
                              className="text-xs text-red-500 hover:text-red-600 flex items-center gap-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Remove
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Desktop Layout */}
                      <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_auto] gap-4 items-center">
                        <div className="flex items-center gap-4">
                          <Link href={`/product/${product.id}`} className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                            <Image src={product.image} alt={product.name} width={64} height={64} className="object-cover w-full h-full" />
                          </Link>
                          <div>
                            <Link href={`/product/${product.id}`} className="font-semibold text-gray-900 hover:text-primary-600 transition-colors">
                              {product.name}
                            </Link>
                            <p className="text-xs text-gray-500">{product.category}</p>
                          </div>
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{formatPrice(product.price)}</p>
                          {product.originalPrice && (
                            <p className="text-xs text-gray-400 line-through">{formatPrice(product.originalPrice)}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-yellow-400">★</span>
                          <span className="text-sm font-medium text-gray-700">{product.rating}</span>
                          <span className="text-xs text-gray-400">({product.reviews})</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => {
                              addToCart(product, 1);
                              setIsCartOpen(true);
                            }}
                            className="p-2 rounded-lg bg-primary-50 text-primary-600 hover:bg-primary-100 transition-colors"
                            title="Add to Cart"
                          >
                            <ShoppingCart className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => removeFromWishlist(product.id)}
                            className="p-2 rounded-lg bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                            title="Remove"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Summary */}
            <aside className="lg:w-80 flex-shrink-0">
              <div className="bg-white rounded-2xl shadow-sm border p-6 sticky top-24">
                <h3 className="font-bold text-gray-900 mb-4">Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Items in Wishlist</span>
                    <span className="font-semibold text-gray-900">{wishlistProducts.length}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Total Value</span>
                    <span className="font-semibold text-gray-900">
                      {formatPrice(wishlistProducts.reduce((sum, p) => sum + p.price, 0))}
                    </span>
                  </div>
                  {wishlistProducts.some((p) => p.originalPrice) && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Potential Savings</span>
                      <span className="font-semibold">
                        {formatPrice(
                          wishlistProducts.reduce((sum, p) => sum + ((p.originalPrice || p.price) - p.price), 0)
                        )}
                      </span>
                    </div>
                  )}
                </div>

                <div className="border-t mt-5 pt-5">
                  <button
                    onClick={handleAddAllToCart}
                    className="w-full btn btn-primary flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Add All to Cart
                  </button>
                  <button
                    onClick={() => wishlistProducts.forEach((p) => removeFromWishlist(p.id))}
                    className="w-full mt-3 text-sm text-gray-500 hover:text-red-600 transition-colors py-2"
                  >
                    Clear Wishlist
                  </button>
                </div>

                {/* Tips */}
                <div className="mt-6 bg-gray-50 rounded-xl p-4">
                  <p className="text-xs text-gray-500">
                    💡 <span className="font-semibold text-gray-600">Tip:</span> Add products to your wishlist to track prices and get notified when they go on sale.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}