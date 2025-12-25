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
import Image15 from "../../src/assets/small-cards/image15.png";
import Image16 from "../../src/assets/small-cards/image16.png";

// Reusable Card Component
const Card = ({ image, title }) => {
  return (
    <div className="flex flex-col py-8 items-center cursor-pointer group">
      <div className="w-24 h-24 mb-2 flex items-center justify-center">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-contain"
        />
      </div>
      <p className="text-sm text-center text-gray-900 font-medium leading-tight whitespace-pre-line">{title}</p>
    </div>
  );
};

export default function SmallCards() {
  const cardsData = [
    { image: Image1, title: "Air Jordan 1" },
    { image: Image2, title: "Air Max" },
    { image: Image3, title: "Graphic Tees" },
    { image: Image4, title: "Dunk" },
    { image: Image5, title: "Air Force 1" },
    { image: Image6, title: "24.7 Collection" },
    { image: Image7, title: "Vomero 5" },
    { image: Image8, title: "Shox" },
    { image: Image9, title: "ACG" },
    { image: Image10, title: "Rejuven8" },
    { image: Image11, title: "Vomero Plus" },
    { image: Image12, title: "Pegasus Premium" },
    { image: Image13, title: "Fan Gear" },
    { image: Image14, title: "Jordan Retro" },
    { image: Image15, title: "Lebron XXIII" },
    { image: Image16, title: "Tatum 4" }
  ];

  return (
    <div className="w-full bg-white py-10">
      <div className="max-w-7xl mx-auto">
        {/* First Row - 8 items */}
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-20 mb-8">
          {cardsData.slice(0, 8).map((card, index) => (
            <Card key={index} image={card.image} title={card.title} />
          ))}
        </div>
        
        {/* Second Row - 8 items */}
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-20">
          {cardsData.slice(8, 16).map((card, index) => (
            <Card key={index + 8} image={card.image} title={card.title} />
          ))}
        </div>
      </div>
    </div>
  );
}