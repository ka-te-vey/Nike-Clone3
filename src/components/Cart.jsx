import React, { useState } from 'react';
import { ChevronDown, Info, ChevronLeft, ChevronRight } from 'lucide-react';

export default function ShoppingBag() {
  const [showPromoCode, setShowPromoCode] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [scrollPosition, setScrollPosition] = useState(0);

  const products = [
    {
      id: 1,
      name: 'Nike Dunk Low',
      category: "Little Kids' Shoes",
      price: 50.97,
      originalPrice: 72.00,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80'
    },
    {
      id: 2,
      name: 'Nike Dunk Low',
      category: "Big Kids' Shoes",
      price: 45.97,
      originalPrice: 90.00,
      image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80'
    },
    {
      id: 3,
      name: 'Ja 3 By You',
      category: 'Custom Basketball Shoes',
      price: 145.00,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&q=80'
    },
    {
      id: 4,
      name: 'Air Jordan 1 Mid',
      category: "Men's Shoes",
      price: 125.00,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=500&q=80'
    },
    {
      id: 5,
      name: 'Nike Air Max 90',
      category: "Women's Shoes",
      price: 130.00,
      originalPrice: 160.00,
      image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&q=80'
    },
    {
      id: 6,
      name: 'Nike Blazer Mid',
      category: "Men's Shoes",
      price: 100.00,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500&q=80'
    },
    {
      id: 7,
      name: 'Nike React Infinity',
      category: 'Running Shoes',
      price: 160.00,
      originalPrice: 180.00,
      image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&q=80'
    },
    {
      id: 8,
      name: 'Nike SB Dunk',
      category: 'Skateboarding Shoes',
      price: 110.00,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500&q=80'
    },
    {
      id: 9,
      name: 'Nike Cortez',
      category: "Men's Shoes",
      price: 80.00,
      originalPrice: 95.00,
      image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=500&q=80'
    },
    {
      id: 10,
      name: 'Nike Air Force 1',
      category: "Women's Shoes",
      price: 110.00,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80'
    }
  ];

  const handleScroll = (direction) => {
    const container = document.getElementById('product-scroll');
    const scrollAmount = 400;
    if (direction === 'left') {
      container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      setScrollPosition(Math.max(0, scrollPosition - scrollAmount));
    } else {
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      setScrollPosition(scrollPosition + scrollAmount);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Side - Bag */}
          <div className="lg:col-span-2">
            <h1 className="text-2xl font-medium mb-2">Bag</h1>
            <p className="text-gray-600 mb-8">There are no items in your bag.</p>
          </div>

          {/* Right Side - Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white sticky top-8">
              <h2 className="text-2xl font-medium mb-6">Summary</h2>

              {/* Promo Code Section */}
              <div className="mb-6">
                <button
                  onClick={() => setShowPromoCode(!showPromoCode)}
                  className="w-full flex items-center justify-between py-3 text-left"
                >
                  <span className="text-base">Do you have a Promo Code?</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      showPromoCode ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {showPromoCode && (
                  <div className="mt-3 flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter promo code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-black"
                    />
                    <button className="px-6 py-3 bg-white border border-gray-300 rounded-full hover:bg-gray-50 font-medium">
                      Apply
                    </button>
                  </div>
                )}
              </div>

              {/* Summary Details */}
              <div className="space-y-4 pb-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-base">Subtotal</span>
                    <Info className="w-4 h-4 text-gray-400" />
                  </div>
                  <span className="text-base">—</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-base">Estimated Shipping & Handling</span>
                  <span className="text-base">Free</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-base">Estimated Tax</span>
                    <Info className="w-4 h-4 text-gray-400" />
                  </div>
                  <span className="text-base">—</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between py-6 border-b border-gray-200">
                <span className="text-base font-medium">Total</span>
                <span className="text-base font-medium">—</span>
              </div>

              {/* Free Shipping Message */}
              <div className="py-6">
                <p className="text-sm text-gray-700">
                  Add <span className="font-semibold">$50.00</span> more to qualify for{' '}
                  <span className="font-semibold">Free Shipping</span> as a Member!{' '}
                  <a href="#" className="underline font-medium">
                    Join us
                  </a>{' '}
                  or{' '}
                  <a href="#" className="underline font-medium">
                    Sign-in
                  </a>
                </p>

                {/* Progress Bar */}
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full w-0 bg-black rounded-full"></div>
                  </div>
                  <span className="text-sm font-medium">$50</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button className="w-full bg-gray-200 text-gray-400 py-4 rounded-full text-base font-medium mb-4 cursor-not-allowed">
                Checkout
              </button>

              {/* Klarna Payment */}
              <div className="border border-gray-200 rounded-lg p-4 text-center">
                <p className="text-sm mb-2">
                  Pay later with{' '}
                  <span className="font-bold text-lg">Klarna</span>
                </p>
                <a href="#" className="text-sm underline font-medium">
                  Check purchase power
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Favorites Section */}
        <div className="mt-16 pt-12">
          <h2 className="text-2xl font-medium mb-2">Favorites</h2>
          <p className="text-base mb-8">
            Want to view your favorites?{' '}
            <a href="#" className="underline font-medium">Join us</a> or{' '}
            <a href="#" className="underline font-medium">Sign-in</a>
          </p>
        </div>

        {/* You Might Also Like Section */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-medium">You Might Also Like</h2>
            <div className="flex gap-2">
              <button
                onClick={() => handleScroll('left')}
                className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => handleScroll('right')}
                className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Product Carousel */}
          <div
            id="product-scroll"
            className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {products.map((product) => (
              <div
                key={product.id}
                className="flex-shrink-0 w-[400px] cursor-pointer group"
              >
                <div className="bg-gray-50 rounded-lg overflow-hidden mb-3 aspect-square">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="px-2">
                  <h3 className="font-medium text-base mb-1">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{product.category}</p>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-base">${product.price.toFixed(2)}</span>
                    {product.originalPrice && (
                      <span className="text-gray-400 line-through text-sm">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Single progress bar under all cards */}
          <div className="w-full h-1 bg-gray-200 rounded-full mt-6 overflow-hidden">
            <div 
              className="h-full bg-black rounded-full transition-all duration-300"
              style={{ width: '10%' }}
            ></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}