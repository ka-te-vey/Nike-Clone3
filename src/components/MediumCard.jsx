import React from 'react';
import Football from "../../src/assets/big-cards/nike-just-do-it3.jpg";
import Soccer from "../../src/assets/big-cards/nike-just-do-it4.jpg";
import Basketball from "../../src/assets/big-cards/nike-just-do-it5.jpg";

import Image1 from "../../src/assets/small-cards/image1.png";
import Image2 from "../../src/assets/small-cards/image2.png";
import Image3 from "../../src/assets/small-cards/image3.png";
import Image4 from "../../src/assets/small-cards/image4.png";
import Image5 from "../../src/assets/small-cards/image5.png";
import Image6 from "../../src/assets/small-cards/image6.png";
import Image7 from "../../src/assets/small-cards/image7.png";
import Image8 from "../../src/assets/small-cards/image8.png";
import Image9 from "../../src/assets/small-cards/image9.png";
import Image10 from "../../src/assets/small-cards/image10.png";
import Image11 from "../../src/assets/small-cards/image11.png";
import Image12 from "../../src/assets/small-cards/image12.png";
import Image13 from "../../src/assets/small-cards/image13.png";
import Image14 from "../../src/assets/small-cards/image14.png";
import Image15 from "../../src/assets/small-cards/image15.png";
import Image16 from "../../src/assets/small-cards/image16.png";
import { SiNike } from "react-icons/si";

const Card = ({ image, title }) => {
  return (
    <div className="flex flex-col items-center cursor-pointer group">
      <div className="w-24 h-24 mb-2 flex items-center justify-center">
        <img
          src={image}
          alt={title}
          className="w-18 h-full object-contain"
        />
      </div>
      <p className="text-xs text-center text-gray-900 font-bold leading-tight whitespace-pre-line">{title}</p>
    </div>
  );
};

export default function MediumCard() {
  const CardData = [
    { image: Image1, title: "Air Jordan 1" },
    { image: Image2, title: "Air Max" },
    { image: Image3, title: "Graphic Tees" },
    { image: Image4, title: "Dunk" },
    { image: Image5, title: "Air Force 1" },
    { image: Image6, title: "24.7\nCollection" },
    { image: Image7, title: "Vomero 5" },
    { image: Image8, title: "Shox" },
    { image: Image9, title: "ACG" },
    { image: Image10, title: "Rejuven8" },
    { image: Image11, title: "Vomero Plus" },
    { image: Image12, title: "Pegasus\nPremium" },
    { image: Image13, title: "Fan Gear" },
    { image: Image14, title: "Jordan Retro" },
    { image: Image15, title: "Lebron XXIII" },
    { image: Image16, title: "Tatum 4" }
  ];

  return (
    <div className="max-w-full mx-auto py-12">
      {/* Three Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 px-10 mb-12">
        {/* First Image Section - Football */}
        <div className="relative overflow-hidden group">
          <img
            src={Football}
            alt="Football"
            className="w-full h-auto object-cover"
          />
          <div className="absolute bottom-8 left-8">
            <button className="bg-white text-black px-5 py-2 rounded-full font-medium hover:bg-gray-200 transition-colors text-sm">
              Shop Football
            </button>
          </div>
        </div>

        {/* Second Image Section - Soccer */}
        <div className="relative overflow-hidden group">
          <img
            src={Soccer}
            alt="Soccer"
            className="w-full h-auto object-cover"
          />
          <div className="absolute bottom-8 left-8">
            <button className="bg-white text-black px-5 py-2 rounded-full font-medium hover:bg-gray-200 transition-colors text-sm">
              Shop Soccer
            </button>
          </div>
        </div>

        {/* Third Image Section - Basketball */}
        <div className="relative overflow-hidden group">
          <img
            src={Basketball}
            alt="Basketball"
            className="w-full h-auto object-cover"
          />
          <div className="absolute bottom-8 left-8">
            <button className="bg-white text-black px-5 py-2 rounded-full font-medium hover:bg-gray-200 transition-colors text-sm">
              Shop Basketball
            </button>
          </div>
        </div>
      </div>

      {/* Spotlight Section */}
      <div className="text-center mt-16 mb-6">
        <h2 className="text-7xl font-extrabold text-black mb-3" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
          SPOTLIGHT
        </h2>
        <p className="text-base text-md font-medium text-gray-700">
          Classic silhouettes and cutting-edge innovation to build your game from the ground up.
        </p>
      </div>

      {/* Small Cards Section */}
      <div className="w-full bg-white py-20">
        <div className="max-w-7xl mx-auto px-20">
          {/* First Row - 8 items */}
          <div className="grid grid-cols-4 px-12 sm:grid-cols-6 md:grid-cols-8 gap-8 mb-10">
            {CardData.slice(0, 8).map((card, index) => (
              <Card key={index} image={card.image} title={card.title} />
            ))}
          </div>

          {/* Second Row - 8 items */}
          <div className="grid grid-cols-4 px-12 sm:grid-cols-6 md:grid-cols-8 gap-8">
            {CardData.slice(8, 16).map((card, index) => (
              <Card key={index + 8} image={card.image} title={card.title} />
            ))}
          </div>
        </div>
      </div>

      {/* Nike Logo and Footer Links */}
      <div className="text-center mt-16">
        <div className="flex justify-center mb-6">
          <SiNike className="text-8xl text-black" />
        </div>
        <div className="flex justify-center font-bold gap-8 text-md text-gray-700">
          <a href="#" className="hover:text-gray-900">Find a Store</a>
          <a href="#" className="hover:text-gray-900">Help</a>
          <a href="#" className="hover:text-gray-900">Join Us</a>
          <a href="#" className="hover:text-gray-900">Sign In</a>
        </div>
      </div>
    </div>
  );
}