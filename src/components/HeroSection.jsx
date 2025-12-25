import React from "react";

export default function HeroSection() {
  return (
    <div className="max-w-full">
      {/* Video Section */}
      <div className="max-w-full">
        <video
          src="../../src/assets/WHY DO IT_ _ NIKE.mp4"
          autoPlay
          loop
          muted
          playsInline
          controlsList="nodownload"
          disablePictureInPicture
          className="w-full h-175 object-cover"
          onContextMenu={(e) => e.preventDefault()}
        />
      </div>

      {/* Images Grid Section */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-0">
        {/* First Image Section */}
        <div className="relative overflow-hidden group">
          <img
            src="../../src/assets/nike-just-do-it.jpg"
            alt="Jutta Leerdam in Nike SKIMS"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-linear-to-t from-black/70 to-transparent">
            <p className="text-white font-bold text-md mb-2">Jutta Leerdam in Nike SKIMS</p>
            <h2 className="text-white text-3xl font-bold mb-4">Jutta's Picks</h2>
            <button className="bg-white text-black px-6 py-2 rounded-full font-medium hover:bg-gray-200 transition-colors">
              Shop
            </button>
          </div>
        </div>

        {/* Second Image Section */}
        <div className="relative overflow-hidden group">
          <img
            src="../../src/assets/nike-just-do-it1.jpg"
            alt="NBA 2025-26 City Edition"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-linear-to-t from-black/70 to-transparent">
            <p className="text-white font-bold text-md mb-2">NBA 2025-26 City Edition</p>
            <h2 className="text-white text-3xl font-bold mb-4">Every Jersey Tells A Story</h2>
            <button className="bg-white text-black px-6 py-2 rounded-full font-medium hover:bg-gray-200 transition-colors">
              Shop
            </button>
          </div>
        </div>
      </div>

      {/* 3 Cards */}
      <div className="w-full grid grid-cols-3 md:grid-cols-3 gap-6">
        <div className="relative overflow-hidden group">

        </div>
      </div>
    </div>
  );
}