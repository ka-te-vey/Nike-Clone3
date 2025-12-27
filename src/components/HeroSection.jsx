import React, { useState, useRef } from "react";
import Vdo1 from "../../src/assets/vdo/video1.mp4";
import Vdo2 from "../../src/assets/vdo/video2.mp4";
import Vdo3 from "../../src/assets/vdo/video3.mp4";
import Image1 from "../../src/assets/big-cards/nike-just-do-it1.jpg";
import Image2 from "../../src/assets/big-cards/nike-just-do-it2.jpg";
import { FaPause } from "react-icons/fa6";
import { FaPlay } from "react-icons/fa";
import { GrPrevious } from "react-icons/gr";
import { GrNext } from "react-icons/gr";

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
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

  return (
    <div className="max-w-full">
      {/* Video Slideshow Section */}
      <div className="relative w-full h-200 bg-black">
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
            className="w-auto h-auto object-cover"
          />
          <div className="absolute left-0 right-0 p-8 bg-linear-to-t from-black/70 to-transparent">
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
            className="w-auto h-auto object-cover"
          />
          <div className="absolute left-0 right-0 p-8 bg-linear-to-t from-black/70 to-transparent">
            <p className="text-white font-semibold text-lg mb-2">Nike Tech Fleece</p>
            <h2 className="text-white text-4xl font-bold mb-4">Armor Made for City Movement</h2>
            <button className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors">
              Shop
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}