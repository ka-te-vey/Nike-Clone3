import React, { useState, useRef } from "react";
import Vdo1 from "../../src/assets/vdo/video1.mp4";
import Vdo2 from "../../src/assets/vdo/video2.mp4";
import Vdo3 from "../../src/assets/vdo/video3.mp4";
import Image1 from "../../src/assets/big-cards/nike-just-do-it1.jpg";
import Image2 from "../../src/assets/big-cards/nike-just-do-it2.jpg";
import Image3 from "../../src/assets/big-cards/nike-just-do-it3.jpg";
import Image4 from "../../src/assets/big-cards/nike-just-do-it4.jpg";
import Image5 from "../../src/assets/big-cards/nike-just-do-it5.jpg";
import { FaPause } from "react-icons/fa6";
import { FaPlay } from "react-icons/fa";
import { GrPrevious } from "react-icons/gr";
import { GrNext } from "react-icons/gr";
import SmallImage1 from "../../src/assets/smallcard/image1.png";
import SmallImage2 from "../../src/assets/smallcard/image2.png";
import SmallImage3 from "../../src/assets/smallcard/image3.png";
import SmallImage4 from "../../src/assets/smallcard/image4.png";
import SmallImage5 from "../../src/assets/smallcard/image5.png";
import SmallImage6 from "../../src/assets/smallcard/image6.png";
import SmallImage7 from "../../src/assets/smallcard/image7.png";
import SmallImage8 from "../../src/assets/smallcard/image8.png";
import SmallImage9 from "../../src/assets/smallcard/image9.png";
import SmallImage10 from "../../src/assets/smallcard/image10.png";
import SmallImage11 from "../../src/assets/smallcard/image11.png";
import SmallImage12 from "../../src/assets/smallcard/image12.png";
import SmallImage13 from "../../src/assets/smallcard/image13.png";
import SmallImage14 from "../../src/assets/smallcard/image14.png";
import SmallImage15 from "../../src/assets/smallcard/image15.png";
import SmallImage16 from "../../src/assets/smallcard/image16.png";
import { SiNike } from "react-icons/si";

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const videoRef = useRef(null);

  const videos = [Vdo1, Vdo2, Vdo3];

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev === videos.length - 1 ? 0 : prev + 1));
  };

  const handleToggleShowAll = () => {
    setShowAll(!showAll);
  };

  const smallCards = [
    { image: SmallImage1, title: "Air Jordan 1" },
    { image: SmallImage2, title: "Air Max" },
    { image: SmallImage3, title: "Graphic Tees" },
    { image: SmallImage4, title: "Dunk" },
    { image: SmallImage5, title: "Air Force 1" },
    { image: SmallImage6, title: "24.7 Collection" },
    { image: SmallImage7, title: "Vomero 5" },
    { image: SmallImage8, title: "Shox" },
    { image: SmallImage9, title: "ACG" },
    { image: SmallImage10, title: "Rejuven8" },
    { image: SmallImage11, title: "Vomero Plus" },
    { image: SmallImage12, title: "Pegasus Premium" },
    { image: SmallImage13, title: "Fan Gear" },
    { image: SmallImage14, title: "Jordan Retro" },
    { image: SmallImage15, title: "Lebron XXIII" },
    { image: SmallImage16, title: "Tatum 4" }
  ];

  return (
    <div className="max-w-full">
      {/* Video Slideshow Section */}
      <div className="relative w-full h-screen bg-black">
        <video
          ref={videoRef}
          src={videos[currentSlide]}
          autoPlay
          loop
          muted 
          playsInline
          controlsList="nodownload"
          disablePictureInPicture
          className="w-full h-full object-cover"
          onContextMenu={(e) => e.preventDefault()}
        />

        {/* Overlay Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <h1 className="text-6xl font-black mb-4">BAD LUKA! NICE SHOES.</h1>
          <p className="text-lg mb-6">Luka 5. 360° Control. Full-Length Zoom.</p>
          <div className="flex gap-4">
            <button className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200">
              Shop
            </button>
            <button className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 flex items-center gap-2">
              Watch 
              <FaPlay/>
            </button>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
          {videos.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                currentSlide === index ? "bg-white w-8" : "bg-white/50"
              }`}
            />
          ))}
        </div>

        {/* Controls */}
        <div className="absolute bottom-8 right-8 flex gap-3">
          <button
            onClick={handlePlayPause}
            className="bg-white/10 border-2 border-white hover:bg-white/20 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors"
          >
            {isPlaying ? <FaPause className="w-4 h-4"/> : <FaPlay className="w-4 h-4"/>}
          </button>
          <button
            onClick={handlePrevSlide}
            className="bg-white/80 hover:bg-white text-black w-12 h-12 rounded-full flex items-center justify-center transition-colors"
          >
            <GrPrevious/>
          </button>
          <button
            onClick={handleNextSlide}
            className="bg-white/80 hover:bg-white text-black w-12 h-12 rounded-full flex items-center justify-center transition-colors"
          >
            <GrNext/>
          </button>
        </div>
      </div>

      {/* Images Grid Section */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-0">
        {/* First Image Section */}
        <div className="relative overflow-hidden group h-96 md:h-screen">
          <img
            src={Image1}
            alt="New Year"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-linear-to-t from-black/70 to-transparent">
            <p className="text-white font-semibold text-lg mb-2">New Year</p>
            <h2 className="text-white text-4xl font-bold mb-4">Conquer the Court</h2>
            <button className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors">
              Shop
            </button>
          </div>
        </div>

        {/* Second Image Section */}
        <div className="relative overflow-hidden group h-96 md:h-screen">
          <img
            src={Image2}
            alt="Nike Tech Fleece"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-linear-to-t from-black/70 to-transparent">
            <p className="text-white font-semibold text-lg mb-2">Nike Tech Fleece</p>
            <h2 className="text-white text-4xl font-bold mb-4">Armor Made for City Movement</h2>
            <button className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors">
              Shop
            </button>
          </div>
        </div>
      </div>

      <div className="w-full grid grid-cols-1 mt-12 px-10 md:grid-cols-3 gap-3">
        {/* Image 3 - Football */}
        <div className="relative overflow-hidden group h-screen">
          <img
            src={Image3}
            alt="Football"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-8 left-8">
            <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors text-sm">
              Shop Football
            </button>
          </div>
        </div>

        {/* Image 4 - Nike SKIMS */}
        <div className="relative overflow-hidden group h-screen">
          <img
            src={Image4}
            alt="Nike SKIMS"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-8 left-8">
            <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors text-sm">
              Shop Nike SKIMS
            </button>
          </div>
        </div>

        {/* Image 5 - Basketball */}
        <div className="relative overflow-hidden group h-screen">
          <img
            src={Image5}
            alt="Basketball"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-8 left-8">
            <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors text-sm">
              Shop Basketball
            </button>
          </div>
        </div>
      </div>

      {/* Spotlight Section */}
      <div className="w-full bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className={`text-center mb-12 spotlight-header ${showAll ? 'spotlight-header-hidden' : ''}`}>
            <h2 className="text-5xl font-black mb-3">SPOTLIGHT</h2>
            <p className="text-sm text-gray-600">Classic silhouettes and cutting-edge innovation to build your game from the ground up.</p>
          </div>

          {/* Items Grid - Combined */}
          <div className={`spotlight-grid grid grid-cols-4 md:grid-cols-8 gap-4 mb-8 ${showAll ? 'show-all' : ''}`}>
            {smallCards.map((card, index) => (
              <div 
                key={index} 
                className={`spotlight-item flex flex-col items-center cursor-pointer ${index >= 6 ? 'hidden-initially' : ''}`}
              >
                <div className="spotlight-image-container w-16 h-16 mb-3 flex items-center justify-center">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="spotlight-title text-sm text-center text-gray-900 font-medium">{card.title}</p>
              </div>
            ))}
          </div>

          {/* See All Button */}
          <div className={`see-all-container flex justify-center mt-8 ${showAll ? 'see-all-expanded' : ''}`}>
            <button 
              onClick={handleToggleShowAll}
              onTouchStart={(e) => {
                e.currentTarget.style.transform = 'scale(0.95)';
              }}
              onTouchEnd={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
              className="see-all-btn bg-white border-2 border-black text-black px-6 py-2 rounded-full font-semibold hover:bg-black hover:text-white transition-all text-sm"
            >
              {showAll ? '✕' : 'See All ↓'}
            </button>
          </div>
        </div>
        <div className="w-full">
          <SiNike className="mx-auto mt-20 w-20 h-20 text-black"/>
          <div className="flex justify-center gap-6 mt-6 mb-6 text-sm text-gray-600">
            <p className="cursor-pointer hover:text-gray-900">Find a Store</p>
            <p className="cursor-pointer hover:text-gray-900">Help</p>
            <p className="cursor-pointer hover:text-gray-900">Join Us</p>
            <p className="cursor-pointer hover:text-gray-900">Sign In</p>
          </div>
        </div>
      </div>

      {/* RESPONSIVE CODE FOR 430PX (MOBILE) */}
      <style jsx>{`
        @media (max-width: 430px) {
          /* Video Section */
          .absolute.inset-0 h1 {
            font-size: 2.25rem;
            line-height: 2.5rem;
            padding: 0 1rem;
            text-align: center;
            font-weight: 900;
          }
          
          .absolute.inset-0 p {
            font-size: 0.875rem;
            text-align: center;
            padding: 0 1rem;
          }

          .absolute.bottom-8.right-8 button:not(:first-child) {
            display: none;
          }

          /* Two-column grid */
          .grid.md\\:grid-cols-2 {
            grid-template-columns: 1fr;
          }

          .grid.md\\:grid-cols-2 > div {
            height: 100vh;
          }

          /* Three-image grid - Horizontal scroll */
          .grid.mt-12.md\\:grid-cols-3 {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            margin-top: 0;
            padding: 0;
            gap: 0;
          }

          .grid.mt-12.md\\:grid-cols-3::-webkit-scrollbar {
            display: none;
          }

          .grid.mt-12.md\\:grid-cols-3 > div {
            min-width: 100%;
            scroll-snap-align: start;
          }

          /* Spotlight section - 3 columns on mobile with better spacing */
          .spotlight-grid {
            grid-template-columns: repeat(3, 1fr) !important;
            row-gap: 4rem !important;
            column-gap: 1rem !important;
            padding: 0 1.5rem !important;
            margin-bottom: 0 !important;
          }

          /* Hide items after 6th by default */
          .spotlight-item.hidden-initially {
            display: none !important;
          }

          /* Show all items when expanded */
          .spotlight-grid.show-all .spotlight-item {
            display: flex !important;
          }

          /* MUCH LARGER images on mobile to match sample */
          .spotlight-image-container {
            width: 100px !important;
            height: 100px !important;
            margin-bottom: 0.75rem !important;
          }

          /* Larger, bolder text */
          .spotlight-title {
            font-size: 0.875rem !important;
            font-weight: 600 !important;
            line-height: 1.2 !important;
          }

          /* Hide title and description when expanded */
          .spotlight-header-hidden {
            display: none !important;
          }

          /* Button container positioning */
          .see-all-container {
            margin-top: 3rem !important;
          }

          /* Position close button at top right when expanded */
          .see-all-expanded {
            position: fixed !important;
            top: 1rem;
            right: 1rem;
            margin-top: 0 !important;
            z-index: 9999;
          }

          .see-all-expanded .see-all-btn {
            width: 48px !important;
            height: 48px !important;
            padding: 0 !important;
            border-radius: 50% !important;
            font-size: 1.5rem !important;
            line-height: 1 !important;
            box-shadow: 0 4px 12px rgba(0,0,0,0.25) !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
          }

          /* Ensure button is VERY touchable */
          .see-all-btn {
            min-height: 48px !important;
            min-width: 120px !important;
            touch-action: manipulation !important;
            -webkit-tap-highlight-color: rgba(0,0,0,0.1) !important;
            user-select: none !important;
            cursor: pointer !important;
            transition: all 0.2s ease !important;
          }

          .see-all-btn:active {
            transform: scale(0.95) !important;
          }

          /* Add padding when expanded for better scrolling */
          .spotlight-grid.show-all {
            padding-top: 4rem !important;
            padding-bottom: 2rem !important;
          }
        }

        @media (min-width: 431px) {
          .see-all-container {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}