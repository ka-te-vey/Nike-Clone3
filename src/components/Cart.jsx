import React, { useState } from 'react';
import { ChevronDown, Info, ChevronLeft, ChevronRight } from 'lucide-react';
import Image1 from "../../src/assets/image1.png";
import Image2 from "../../src/assets/image2.png";
import Image3 from "../../src/assets/image3.png";
import Image4 from "../../src/assets/image4.png";
import Image5 from "../../src/assets/image5.png";
import Image6 from "../../src/assets/image6.png";
import Image7 from "../../src/assets/image7.png";
import Image8 from "../../src/assets/image8.png";
import Image9 from "../../src/assets/image9.png";
import Image10 from "../../src/assets/image10.png";

export default function ShoppingBag() {
  const [showPromoCode, setShowPromoCode] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [scrollPosition, setScrollPosition] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 430);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const products = [
    {
      id: 1,
      name: 'Nike Dunk Low',
      category: "Big Kid's Shoes",
      price: 45.97,
      originalPrice: 90.00,
      image: Image1
    },
    {
      id: 2,
      name: 'Ja 3 By You',
      category: "Custom Basketball Shoes",
      price: 145.00,
      originalPrice: null,
      image: Image2
    },
    {
      id: 3,
      name: 'Nike Dunk Low',
      category: "Little Kid's Shoes",
      price: 50.97,
      originalPrice: 72.00,
      image: Image3
    },
    {
      id: 4,
      name: 'Air Jordan 1 Mid',
      category: "Men's Shoes",
      price: 130.00,
      originalPrice: null,
      image: Image4
    },
    {
      id: 5,
      name: 'Nike Calm',
      category: "Men's Slides",
      price: 35.97,
      originalPrice: 55.00,
      image: Image5
    },
    {
      id: 6,
      name: 'Nike Sportwear Club Fleece',
      category: "Joggers",
      price: 39.97,
      originalPrice: 60.00,
      image: Image6
    },
    {
      id: 7,
      name: 'Nike V5 RNR',
      category: "Men's Shoes",
      price: 95.00,
      originalPrice: null,
      image: Image7
    },
    {
      id: 8,
      name: 'Nike ReactX Rejeven8',
      category: "Men's Shoes",
      price: 75.00,
      originalPrice: null,
      image: Image8
    },
    {
      id: 9,
      name: 'Nike Club',
      category: "Men's Joggers",
      price: 60.00,
      originalPrice: null,
      image: Image9
    },
    {
      id: 10,
      name: 'Nike Victori One',
      category: "Men's Slides",
      price: 37.00,
      originalPrice: null,
      image: Image10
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

  const handleScrollUpdate = (e) => {
    const container = e.target;
    const scrollLeft = container.scrollLeft;
    const scrollWidth = container.scrollWidth - container.clientWidth;
    const scrollPercentage = scrollWidth > 0 ? (scrollLeft / scrollWidth) * 100 : 0;
    setScrollProgress(scrollPercentage);
  };

  return (
    <div className="min-h-screen bg-white" style={isMobile ? { paddingBottom: '200px' } : {}}>
      <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" style={isMobile ? { display: 'block' } : {}}>
          {/* Left Side - Bag */}
          <div className="lg:col-span-2">
            <h1 className="text-2xl font-medium mb-2" style={isMobile ? { textAlign: 'center', fontSize: '1.5rem' } : {}}>Bag</h1>
            <p className="text-black font-medium mb-6" style={isMobile ? { textAlign: 'center', fontSize: '0.875rem', marginBottom: '0.5rem' } : {}}>
              {isMobile ? '0 Items | —' : 'There are no items in your bag.'}
            </p>
            {isMobile && <div style={{ borderBottom: '1px solid #e5e7eb', marginBottom: '1.5rem' }}></div>}
            {isMobile && (
              <p className="text-black font-medium" style={{ fontSize: '0.875rem', marginTop: '1rem', marginBottom: '2rem' }}>
                There are no items in your bag.
              </p>
            )}
          </div>

          {/* Right Side - Summary */}
          <div className="lg:col-span-1" style={isMobile ? { marginTop: '0' } : {}}>
            <div className="bg-white sticky top-8" style={isMobile ? { position: 'static' } : {}}>
              <h2 className="text-2xl font-medium mb-4" style={isMobile ? { fontSize: '1.25rem', marginBottom: '1rem' } : {}}>Summary</h2>

              {/* Promo Code Section */}
              <div className="mb-4" style={isMobile ? { marginBottom: '1rem' } : {}}>
                <button
                  onClick={() => setShowPromoCode(!showPromoCode)}
                  className="w-full flex items-center justify-between py-3 text-left"
                  style={isMobile ? { padding: '0.75rem 0', fontSize: '0.875rem' } : {}}
                >
                  <span className="text-md font-medium">Do you have a Promo Code?</span>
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
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                    />
                    <button className="px-6 py-3 bg-white text-gray-600 border border-gray-300 rounded-full hover:bg-gray-50 font-medium">
                      Apply
                    </button>
                  </div>
                )}
              </div>

              {/* Summary Details */}
              <div className="space-y-3 pb-4 border-b border-gray-200" style={isMobile ? { fontSize: '0.875rem', paddingBottom: '1rem', marginBottom: '1rem' } : {}}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-md font-medium">Subtotal</span>
                    <Info className="w-4 h-4 text-gray-400" />
                  </div>
                  <span className="text-base">—</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-md font-medium">Estimated Shipping & Handling</span>
                  <span className="text-md font-medium">Free</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-md font-medium">Estimated Tax</span>
                    <Info className="w-4 h-4 text-gray-400" />
                  </div>
                  <span className="text-base">—</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between py-4 border-b border-gray-200" style={isMobile ? { paddingTop: '1rem', paddingBottom: '1rem', fontSize: '0.875rem', borderBottom: 'none' } : {}}>
                <span className="text-base font-medium">Total</span>
                <span className="text-base font-medium">—</span>
              </div>

              {/* Desktop Only Content */}
              {!isMobile && (
                <>
                  {/* Free Shipping Message */}
                  <div className="py-4">
                    <p className="text-sm font-medium text-gray-700">
                      Add <span className="font-bold">$50.00</span> more to qualify for{' '}
                      <span className="font-bold">Free Shipping</span> as a Member!{' '}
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
                  <button className="w-full bg-gray-200 text-gray-400 py-3 rounded-full text-base font-medium mb-3 cursor-not-allowed">
                    Checkout
                  </button>

                  {/* Klarna Payment */}
                  <div className="border border-gray-200 rounded-lg p-4 text-center">
                    <p className="text-sm font-medium mb-2">
                      Pay later with{' '}
                      <span className="font-bold text-lg">Klarna</span>
                    </p>
                    <a href="#" className="text-sm underline font-medium">
                      Check purchase power
                    </a>
                  </div>
                </>
              )}

              {/* Mobile Only - Klarna at top */}
              {isMobile && (
                <div className="border border-gray-200 rounded-lg p-4 text-center" style={{ marginTop: '1rem' }}>
                  <p className="text-sm font-medium mb-2">
                    Pay later with{' '}
                    <span className="font-bold text-lg">Klarna</span>{' '}
                    <a href="#" className="text-sm underline font-medium">
                      Check purchase power
                    </a>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Favorites Section */}
        <div className="mt-16 pt-12" style={isMobile ? { marginTop: '2rem', paddingTop: '2rem' } : {}}>
          <h2 className="text-2xl font-medium mb-2" style={isMobile ? { fontSize: '1.25rem' } : {}}>Favorites</h2>
          <p className="text-md font-medium mb-8" style={isMobile ? { fontSize: '0.875rem', marginBottom: '1.5rem' } : {}}>
            Want to view your favorites?{' '}
            <a href="#" className="underline font-medium">Join us</a> or{' '}
            <a href="#" className="underline font-medium">Sign-in</a>
          </p>
        </div>

        {/* You Might Also Like Section */}
        <div className="mt-16" style={isMobile ? { marginTop: '2rem' } : {}}>
          <div className="flex items-center justify-between mb-6" style={isMobile ? { marginBottom: '1.5rem' } : {}}>
            <h2 className="text-2xl font-medium" style={isMobile ? { fontSize: '1.25rem' } : {}}>You Might Also Like</h2>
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
            className="flex gap-3 overflow-x-auto scrollbar-hide scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onScroll={handleScrollUpdate}
          >
            {products.map((product) => (
              <div
                key={product.id}
                className="flex-shrink-0 w-[340px] cursor-pointer group"
              >
                <div className="bg-gray-50 rounded-lg overflow-hidden mb-3 aspect-square">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="px-1">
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
          <div className="w-full h-1 bg-gray-300 rounded-full mt-4 overflow-hidden relative">
            <div 
              className="h-full bg-gray-600 rounded-full transition-all duration-200 absolute top-0"
              style={{ 
                width: '30%',
                left: `${scrollProgress * 0.7}%`,
                transform: 'translateX(0)'
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Section */}
      {isMobile && (
        <div 
          style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: 'white',
            padding: '1.5rem 1rem',
            borderTop: '1px solid #e5e7eb',
            zIndex: 50
          }}
        >
          <p className="text-sm font-medium text-gray-700" style={{ fontSize: '0.875rem', marginBottom: '1rem' }}>
            Add <span className="font-bold">$50.00</span> more to qualify for{' '}
            <span className="font-bold">Free Shipping</span> as a Member!{' '}
            <a href="#" className="underline font-medium">
              Join us
            </a>{' '}
            or{' '}
            <a href="#" className="underline font-medium">
              Sign-in
            </a>
          </p>

          {/* Progress Bar */}
          <div className="flex items-center gap-3" style={{ marginBottom: '1rem' }}>
            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full w-0 bg-black rounded-full"></div>
            </div>
            <span className="text-sm font-medium">$50</span>
          </div>

          {/* Checkout Button */}
          <button className="w-full bg-gray-200 text-gray-400 py-3 rounded-full text-base font-medium cursor-not-allowed">
            Go to Checkout
          </button>
        </div>
      )}

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}