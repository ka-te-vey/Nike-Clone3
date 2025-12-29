import React, { useState, useRef, useEffect } from "react";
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
  const [isMobile, setIsMobile] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 430);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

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
      <div className="relative w-full h-screen bg-black" style={isMobile ? { height: '100vh', minHeight: '100vh' } : {}}>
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
          style={isMobile ? { height: '100vh', width: '100vw', objectFit: 'cover' } : {}}
        />

        {/* Overlay Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <h1 
            className="text-6xl font-black mb-4"
            style={isMobile ? {
              fontSize: '2.75rem',
              lineHeight: '3rem',
              padding: '0 2rem',
              textAlign: 'center',
              fontWeight: '900',
              letterSpacing: '-0.02em',
              marginBottom: '1rem'
            } : {}}
          >
            BAD LUKA! NICE SHOES.
          </h1>
          <p 
            className="text-lg mb-6"
            style={isMobile ? {
              fontSize: '1rem',
              textAlign: 'center',
              padding: '0 2rem',
              marginBottom: '2rem',
              fontWeight: '400'
            } : {}}
          >
            Luka 5. 360° Control. Full-Length Zoom.
          </p>
          <div 
            className="flex gap-4"
            style={isMobile ? {
              flexDirection: 'row',
              gap: '1rem',
              justifyContent: 'center',
              padding: '0 2rem',
              width: '100%'
            } : {}}
          >
            <button 
              className="bg-white text-black px-4 py-2 rounded-full font-semibold hover:bg-gray-200"
              style={isMobile ? { fontSize: '1rem', padding: '0.875rem 2rem' } : {}}
            >
              Get Notified
            </button>
            <button 
              className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 flex items-center gap-2"
              style={isMobile ? { fontSize: '1rem', padding: '0.875rem 2rem' } : {}}
            >
              Watch 
              <FaPlay/>
            </button>
          </div>
        </div>

        {/* Slide Indicators */}
        <div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2"
          style={isMobile ? { bottom: '5.5rem', zIndex: 10 } : {}}
        >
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
        <div 
          className="absolute bottom-8 right-8 flex gap-3"
          style={isMobile ? {
            bottom: '2rem',
            right: '2rem',
            left: 'auto',
            gap: '0.75rem',
            zIndex: 10
          } : {}}
        >
          <button
            onClick={handlePlayPause}
            className="bg-white/10 border-2 border-white hover:bg-white/20 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors"
            style={isMobile ? {
              width: '3.5rem',
              height: '3.5rem',
              background: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              border: '2px solid rgba(255, 255, 255, 0.3)'
            } : {}}
          >
            {isPlaying ? <FaPause className="w-4 h-4"/> : <FaPlay className="w-4 h-4"/>}
          </button>
          {!isMobile && (
            <>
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
            </>
          )}
        </div>
      </div>

      {/* Images Grid Section */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-0">
        {/* First Image Section */}
        <div 
          className="relative overflow-hidden group h-96 md:h-screen"
          style={isMobile ? { height: '100vh', minHeight: '100vh', width: '100vw' } : {}}
        >
          <img
            src={Image1}
            alt="New Year"
            className="w-full h-full object-cover"
            style={isMobile ? { width: '100%', height: '100%', objectFit: 'cover' } : {}}
          />
          <div 
            className="absolute bottom-0 left-0 right-0 p-8 bg-linear-to-t from-black/70 to-transparent"
            style={isMobile ? { padding: '2rem' } : {}}
          >
            <p 
              className="text-white font-semibold text-lg mb-2"
              style={isMobile ? { fontSize: '0.95rem', marginBottom: '0.5rem' } : {}}
            >
              Jutta Leerdam in NikeSKIMS
            </p>
            <h2 
              className="text-white text-4xl font-bold mb-4"
              style={isMobile ? { fontSize: '2.25rem', lineHeight: '2.5rem', marginBottom: '1.25rem', fontWeight: '700' } : {}}
            >
              Jutta's Picks
            </h2>
            <button 
              className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors"
              style={isMobile ? { padding: '0.75rem 2rem', fontSize: '0.95rem' } : {}}
            >
              Shop
            </button>
          </div>
        </div>

        {/* Second Image Section */}
        <div 
          className="relative overflow-hidden group h-96 md:h-screen"
          style={isMobile ? { height: '100vh', minHeight: '100vh', width: '100vw' } : {}}
        >
          <img
            src={Image2}
            alt="Nike Tech Fleece"
            className="w-full h-full object-cover"
            style={isMobile ? { width: '100%', height: '100%', objectFit: 'cover' } : {}}
          />
          <div 
            className="absolute bottom-0 left-0 right-0 p-8 bg-linear-to-t from-black/70 to-transparent"
            style={isMobile ? { padding: '2rem' } : {}}
          >
            <p 
              className="text-white font-semibold text-lg mb-2"
              style={isMobile ? { fontSize: '0.95rem', marginBottom: '0.5rem' } : {}}
            >
              NBA 2025-26 City Edition
            </p>
            <h2 
              className="text-white text-4xl font-bold mb-4"
              style={isMobile ? { fontSize: '2.25rem', lineHeight: '2.5rem', marginBottom: '1.25rem', fontWeight: '700' } : {}}
            >
              Every Jersey Tells A Story
            </h2>
            <button 
              className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors"
              style={isMobile ? { padding: '0.75rem 2rem', fontSize: '0.95rem' } : {}}
            >
              Shop
            </button>
          </div>
        </div>
      </div>

      <div 
        className="w-full grid grid-cols-1 mt-12 px-10 md:grid-cols-3 gap-3"
        style={isMobile ? {
          display: 'flex',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
          marginTop: '3rem',
          padding: '0 2rem',
          gap: '1rem'
        } : {}}
      >
        {/* Image 3 - Football */}
        <div 
          className="relative overflow-hidden group h-screen"
          style={isMobile ? { 
            minWidth: 'calc(60% - 0.5rem)', 
            width: 'calc(60% - 0.5rem)', 
            scrollSnapAlign: 'start', 
            flex: '0 0 calc(60% - 0.5rem)',
            display: 'flex',
            flexDirection: 'column'
          } : {}}
        >
          <img
            src={Image3}
            alt="Football"
            className="w-auto h-auto object-cover"
            style={isMobile ? { width: '100%', height: 'auto', objectFit: 'cover', aspectRatio: '3/4' } : {}}
          />
          <div 
            className="absolute bottom-45 left-8"
            style={isMobile ? { position: 'static', marginTop: '1rem', display: 'flex', justifyContent: 'center' } : {}}
          >
            <button 
              className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors text-sm"
              style={isMobile ? { padding: '0.75rem 1.75rem', fontSize: '0.9rem', border: 'none', background: 'white', color: 'black' } : {}}
            >
              Shop Football
            </button>
          </div>
        </div>

        {/* Image 4 - Nike SKIMS */}
        <div 
          className="relative overflow-hidden group h-screen"
          style={isMobile ? { 
            minWidth: 'calc(60% - 0.5rem)', 
            width: 'calc(60% - 0.5rem)', 
            scrollSnapAlign: 'start', 
            flex: '0 0 calc(60% - 0.5rem)',
            display: 'flex',
            flexDirection: 'column'
          } : {}}
        >
          <img
            src={Image4}
            alt="Soccer"
            className="w-auto h-auto object-cover"
            style={isMobile ? { width: '100%', height: 'auto', objectFit: 'cover', aspectRatio: '3/4' } : {}}
          />
          <div 
            className="absolute bottom-45 left-8"
            style={isMobile ? { position: 'static', marginTop: '1rem', display: 'flex', justifyContent: 'center' } : {}}
          >
            <button 
              className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors text-sm"
              style={isMobile ? { padding: '0.75rem 1.75rem', fontSize: '0.9rem', borderRadius: '1.5rem', border: 'none', background: 'white', color: 'black' } : {}}
            >
              Shop Soccer
            </button>
          </div>
        </div>

        {/* Image 5 - Basketball */}
        <div 
          className="relative overflow-hidden group h-screen"
          style={isMobile ? { 
            minWidth: 'calc(60% - 0.5rem)', 
            width: 'calc(60% - 0.5rem)', 
            scrollSnapAlign: 'start', 
            flex: '0 0 calc(60% - 0.5rem)',
            display: 'flex',
            flexDirection: 'column'
          } : {}}
        >
          <img
            src={Image5}
            alt="Basketball"
            className="w-auto h-auto object-cover"
            style={isMobile ? { width: '100%', height: 'auto', objectFit: 'cover', aspectRatio: '3/4' } : {}}
          />
          <div 
            className="absolute bottom-45 left-8"
            style={isMobile ? { position: 'static', marginTop: '1rem', display: 'flex', justifyContent: 'center' } : {}}
          >
            <button 
              className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors text-sm"
              style={isMobile ? { padding: '0.75rem 1.75rem', fontSize: '0.9rem', borderRadius: '1.5rem', border: 'none', background: 'white', color: 'black' } : {}}
            >
              Shop Basketball
            </button>
          </div>
        </div>
      </div>

      {/* Spotlight Section */}
      <div className="w-full bg-white" style={isMobile ? { marginTop: '-16rem' } : {}}>
        <div 
          className="max-w-7xl mx-auto px-32"
          style={isMobile ? { paddingLeft: '1.5rem', paddingRight: '1.5rem' } : {}}
        >
          <div className={`text-center mb-12 ${showAll ? '' : ''}`} style={isMobile && showAll ? { display: 'none' } : {}}>
            <h2 
              className="text-7xl font-black mb-3"
              style={isMobile ? { fontSize: '3rem', marginBottom: '1rem' } : {}}
            >
              SPOTLIGHT
            </h2>
            <p 
              className="text-md font-medium text-black"
              style={isMobile ? { fontSize: '0.875rem', padding: '0 1rem' } : {}}
            >
              Classic silhouettes and cutting-edge innovation to build your game from the ground up.
            </p>
          </div>

          {/* Items Grid - Combined */}
          <div 
            className={`grid grid-cols-4 md:grid-cols-8 gap-4 mb-8`}
            style={isMobile ? {
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '2rem 1rem',
              padding: showAll ? '4rem 0 2rem 0' : '0',
              marginBottom: '2rem'
            } : {}}
          >
            {smallCards.map((card, index) => (
              <div 
                key={index} 
                className="flex flex-col items-center cursor-pointer"
                style={isMobile && !showAll && index >= 6 ? { display: 'none' } : {}}
              >
                <div 
                  className="mt-8 w-16 h-14 mb-3 flex items-center justify-center"
                  style={isMobile ? { width: '85px', height: '85px', marginTop: 0, marginBottom: '0.75rem' } : {}}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <p 
                  className="text-sm text-center text-gray-900 font-medium"
                  style={isMobile ? { fontSize: '0.8rem', fontWeight: '600', lineHeight: '1.2' } : {}}
                >
                  {card.title}
                </p>
              </div>
            ))}
          </div>

          {/* See All Button */}
          {isMobile && (
            <div 
              className="flex justify-center mt-8"
              style={showAll ? {
                position: 'fixed',
                top: '1rem',
                right: '1rem',
                marginTop: 0,
                marginBottom: 0,
                zIndex: 9999
              } : {
                marginTop: '1.5rem',
                marginBottom: '3rem'
              }}
            >
              <button 
                onClick={handleToggleShowAll}
                onTouchStart={(e) => {
                  e.currentTarget.style.transform = 'scale(0.95)';
                }}
                onTouchEnd={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                }}
                className="bg-white border-2 border-black text-black px-6 py-2 rounded-full font-semibold hover:bg-black hover:text-white transition-all text-sm"
                style={showAll ? {
                  width: '3.5rem',
                  height: '3.5rem',
                  padding: 0,
                  borderRadius: '50%',
                  fontSize: '1.5rem',
                  lineHeight: 1,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                } : {
                  minHeight: '44px',
                  touchAction: 'manipulation',
                  userSelect: 'none',
                  cursor: 'pointer'
                }}
              >
                {showAll ? '✕' : 'See All ↓'}
              </button>
            </div>
          )}
        </div>
        <div className="w-full">
          <SiNike 
            className="mx-auto mt-20 w-20 h-20 text-black"
            style={isMobile ? { marginTop: '3rem', width: '4rem', height: '4rem' } : {}}
          />
          <div 
            className="flex justify-center gap-6 mt-6 mb-6 text-sm text-gray-600"
            style={isMobile ? { flexWrap: 'wrap', gap: '1rem', fontSize: '0.75rem' } : {}}
          >
            <p className="cursor-pointer hover:text-gray-900">Find a Store</p>
            <p className="cursor-pointer hover:text-gray-900">Help</p>
            <p className="cursor-pointer hover:text-gray-900">Join Us</p>
            <p className="cursor-pointer hover:text-gray-900">Sign In</p>
          </div>
        </div>
      </div>
    </div>
  );
}