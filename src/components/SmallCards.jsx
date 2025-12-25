import React from 'react';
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

// Reusable Card Component
const Card = ({ image, title }) => {
  return (
    <div className="flex flex-col items-center cursor-pointer group">
      <div className="w-24 h-24 mb-2 flex items-center justify-center">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <p className="text-sm text-center text-gray-900 font-medium">{title}</p>
    </div>
  );
};

export default function SmallCards() {
  const cardsData = [
    { image: Image, title: "Air Jordan 1" },
    { image: Image1, title: "Air Max" },
    { image: Image2, title: "Graphic Tees" },
    { image: Image3, title: "Dunk" },
    { image: Image4, title: "Air Force 1" },
    { image: Image5, title: "24-7 Collection" },
    { image: Image6, title: "Vomero 6" },
    { image: Image7, title: "Shoes" },
    { image: Image8, title: "ACG" },
    { image: Image9, title: "Running" },
    { image: Image10, title: "Vomero Plus" },
    { image: Image11, title: "Pegasus Premium" },
    { image: Image12, title: "Fast Gear" },
    { image: Image13, title: "Jordan Retro" },
    { image: Image14, title: "Lebron XXII" },
  ];

  return (
    <div className="w-full bg-white py-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* First Row - 8 items */}
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-8 mb-8">
          {cardsData.slice(0, 8).map((card, index) => (
            <Card key={index} image={card.image} title={card.title} />
          ))}
        </div>
        
        {/* Second Row - 7 items */}
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-8">
          {cardsData.slice(8, 15).map((card, index) => (
            <Card key={index + 8} image={card.image} title={card.title} />
          ))}
        </div>
      </div>
    </div>
  );
}