import React, { useState } from "react";
import { Search, Menu, X } from "lucide-react"; /* search */
import { SiJordan } from "react-icons/si"; /* Jordan */
import { SiNike } from "react-icons/si"; /* Nike logo */
import Converse from "../../src/assets/converse-seeklogo.png";
import { LiaLockSolid } from "react-icons/lia"; /* Lock */
import { PiHeart } from "react-icons/pi"; /* Heart */
import { GiDrippingStar } from "react-icons/gi"; /* Star */
import { BsQuestionCircle } from "react-icons/bs"; /* Question */
import { LiaBoxSolid } from "react-icons/lia"; /* orders */
import { PiStorefrontLight } from "react-icons/pi"; /* Find a store */
import { GoPerson } from "react-icons/go"; /* Person */

export default function Navbar() {
  const [hoveredMenu, setHoveredMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState(null);

  const menuData = {
    Men: {
      columns: [
        {
          title: "Limited Time",
          links: ["Extra 25% off Select Styles"],
        },
        {
          title: "New & Featured",
          links: [
            "New Arrivals",
            "Best Sellers",
            "Latest Drops",
            "Shop All Gifts",
            "Shop Gift Cards",
            "SNKRS Launch Calendar",
            "Shop All Sale",
          ],
        },
        {
          title: "Shoes",
          links: [
            "All Shoes",
            "Basketball",
            "Football",
            "Jordan",
            "Lifestyle",
            "Retro Running",
            "Running",
            "Shoes $100 & Under",
            "Soccer",
            "Training & Gym",
            "Custom Shoes",
          ],
        },
        {
          title: "Clothing",
          links: [
            "All Clothing",
            "Hoodies & Sweatshirts",
            "Jordan",
            "Matching Sets",
            "Outerwear",
            "Pants",
            "Shorts",
            "Sweatpants",
            "Tops & Graphic Tees",
          ],
        },
        {
          title: "Accessories",
          links: [
            "Bags & Backpacks",
            "Belts",
            "Hats & Headwear",
            "Socks",
            "Sunglasses",
            "Underwear",
            "Recovery Collection",
          ],
        },
      ],
    },
    Women: {
      columns: [
        {
          title: "Limited Time",
          links: ["Extra 25% off Select Styles"],
          subColumn: {
            title: "New & Featured",
            links: [
              "New Arrivals",
              "Best Sellers",
              "Latest Drops",
              "Shop All Gifts",
              "Shop Gift Cards",
              "Nike Style Guide",
              "SNKRS Launch Calendar",
              "Shop All Sale",
            ],
          },
        },
        {
          title: "Shop by Color",
          links: [
            "Blue Hues",
            "Burgundy Beets",
            "Green Edit",
            "Metallics",
            "Pink Pops",
            "Animal Print",
          ],
        },
        {
          title: "Shoes",
          links: [
            "All Shoes",
            "Basketball",
            "Jordan",
            "Lifestyle",
            "Retro Running",
            "Running",
            "Shoes $100 & Under",
            "Soccer",
            "Training & Gym",
            "Custom Shoes",
          ],
        },
        {
          title: "Clothing",
          links: [
            "All Clothing",
            "Bras",
            "Hoodies & Sweatshirts",
            "Leggings",
            "Matching Sets",
            "Outerwear",
            "Pants",
            "Shorts",
            "Sweatpants",
            "Tops & Graphics Tees",
          ],
        },
        {
          title: "Accessories",
          links: [
            "Bags & Backpacks",
            "Belts",
            "Hats & Headwear",
            "Socks",
            "Sunglasses",
            "Recovery Collection",
          ],
        },
      ],
    },
    Kids: {
      columns: [
        {
          title: "Limited Time",
          links: ["Extra 25% Off Select Styles"],
          subColumn: {
            title: "New & Featured",
            links: [
              "New Arrivals",
              "Best Sellers",
              "Shop All Gifts",
              "Shop Gift Cards",
              "Nike X LEGO Collection",
              "Teens",
              "Shop All Sale",
            ],
          },
        },
        {
          title: "All Shoes",
          links: [
            "Big Kids (7-15 yrs)",
            "Little Kids (3-7 yrs)",
            "Baby & Toddle (0-3 yrs)",
            "Basketball",
            "Jorden",
            "Lifestyle",
            "Retro Running",
            "Running",
            "Shoes %80 & Under",
            "Soccer",
          ],
        },
        {
          title: "All Clothing",
          links: [
            "Big Kids (7-15 yrs)",
            "Little Kids (3-7 yrs)",
            "Baby & Toddle (0-3 yrs)",
            "Bras",
            "Hoodies & Sweatshirts",
            "Jordan",
            "Matching Sets",
            "Outwear",
            "Pants & Tights",
            "Shorts",
            "Sweatpans",
            "Tops & T-shirt",
          ],
        },
        {
          title: "Accessories",
          links: [
            "Bags & Backpacks",
            "Belts",
            "Hats & Headwear",
            "Socks",
            "Sunglasses",
          ],
        },
        {
          title: "Shop By Sport",
          links: ["Basketball", "Gymnastics", "Football", "Running", "Soccer"],
        },
      ],
    },
    Jordan: {
      columns: [
        {
          title: "Limited Time",
          links: ["Extra 25% off Select Styles"],
          subColumn: {
            title: "New & Featured",
            links: [
              "New Arrivals",
              "Best Sellers",
              "Shop All Gifts",
              "Shop Gift Cards",
              "Jordan Heat Check",
              "Coldest In The Game Collection",
              "Jordan Sleeper Picks",
              "Shop All Sale",
            ],
          },
        },
        {
          title: "Accessories",
          links: ["Shop All", "Bags & Backpacks", "Hats & Headwear"],
        },
        {
          title: "Sport",
          links: [
            "Jordan Basketball",
            "Jordan Golf",
            "Jordan Cleats",
            "Women's Jordan Training & Gym",
          ],
        },
        {
          title: "Men",
          links: ["Shop All", "Shoes", "AJ1", "Clothing"],
        },
        {
          title: "Women",
          links: ["Shop All", "Shoes", "AJ1", "Clothing"],
        },
      ],
    },
    NikeSKIMS: {
      columns: [
        {
          title: "All Clothing",
          links: [
            "Bras",
            "Tops and Tanks",
            "Leggings",
            "Shorts",
            "Jackets",
            "Accessories",
          ],
        },
        {
          title: "Shop by Color",
          links: [
            "Obsidian",
            "Dark Teal",
            "Dark Sepia",
            "Phoenix",
            "Truffle",
            "Dark Roast",
          ],
        },
        {
          title: "Shop by Material",
          links: ["Shine", "Matte", "Airy", "Vintage Seamless"],
        },
        {
          title: "NikeSKIMS Guides",
          links: [
            "NikeSKIMS Lookbook",
            "NikeSKIMS Bra Guide",
            "NikeSKIMS Fabric Guide",
          ],
        },
      ],
    },
    Sports: {
      columns: [
        {
          title: "Basketball",
          links: ["Shoes", "Apparel", "Equipment", "Kobe", "Jordan", "LeBron"],
          subColumn: {
            title: "Tennis",
            links: ["Shoes", "Apparel", "Equipment"],
          },
        },
        {
          title: "Soccer",
          links: ["Cleats", "Indoor Footwear", "Apparel", "Equipment"],
          subColumn: {
            title: "Training",
            links: ["Shoes", "Socks", "Apparel", "Equipment"],
          },
        },
        {
          title: "Running",
          links: [
            "Road",
            "Race",
            "Trail",
            "Track & Field",
            "Apparel",
            "Equipment",
            "Running Shoe Finder",
          ],
          subColumn: {
            title: "Golf",
            links: ["Shoes", "Apparel", "Equipment"],
          },
        },
        {
          title: "More Sports",
          links: [
            "ACG",
            "Baseball",
            "Cheer",
            "Football",
            "Gymnastics",
            "Lacrosse",
            "Pickleball",
            "Skateboarding",
            "Softball",
            "Swimming",
            "Volleyball",
            "Wrestling",
          ],
        },
        {
          title: "Locker Room",
          links: [
            "NBA Gear",
            "NFL Gear",
            "MLB Gear",
            "WNBA Gear",
            "NCAA Gear",
            "NWSL Gear",
            "Soccer Club Gear",
            "Federations Gear",
          ],
        },
      ],
    },

    Sale: {
      columns: [
        {
          title: "Limited Time",
          links: ["Entra 25% Off Select Styles"],
        },
        {
          title: "Men",
          links: ["Shoes", "Clothing", "Accessories", "Shop All"],
        },
        {
          title: "Women",
          links: ["Shoes", "Clothing", "Accessories", "Shop All"],
        },
        {
          title: "Kids",
          links: ["Shoes", "Clothing", "Accessories", "Shop All"],
        },
        {
          title: "Jorden",
          links: ["Shoes", "Clothing", "Accessories", "Shop All"],
        },
      ],
    },
  };

  const navLinks = [
    "Men",
    "Women",
    "Kids",
    "Jordan",
    "NikeSKIMS",
    "Sports",
    "Sale",
  ];

  const toggleMobileSubmenu = (menu) => {
    setMobileSubmenuOpen(mobileSubmenuOpen === menu ? null : menu);
  };

  return (
    <div className="relative">
      {/* Top Bar - Hidden on mobile */}
      <div className="bg-gray-100 border-b border-gray-200 hidden md:block">
        <div className="max-w-360 mx-auto px-10 h-9 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-4">
            <SiJordan className="h-5 w-5" />
            <img src={Converse} className="h-5 w-5" />
          </div>
          <div className="flex items-center space-x-4">
            <a href="#" className="text-gray-800 hover:text-gray-600">
              Find a Store
            </a>
            <span className="text-gray-400">|</span>
            <a href="#" className="text-gray-800 hover:text-gray-600">
              Help
            </a>
            <span className="text-gray-400">|</span>
            <a href="#" className="text-gray-800 hover:text-gray-600">
              Join Us
            </a>
            <span className="text-gray-400">|</span>
            <a href="#" className="text-gray-800 hover:text-gray-600">
              Sign In
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-360 mx-auto px-4 md:px-10">
          <div className="flex items-center justify-between h-16">
            {/* Nike Logo */}
            <div className="shrink-0">
              <SiNike className="h-12 w-12 md:h-16 md:w-16 fill-black" />
            </div>

            {/* Navigation Links - Desktop only */}
            <nav className="hidden lg:flex space-x-5">
              {navLinks.map((link) => (
                <div
                  key={link}
                  className="relative"
                  onMouseEnter={() => setHoveredMenu(link)}
                  onMouseLeave={() => setHoveredMenu(null)}
                >
                  <a
                    href="#"
                    className="text-black hover:text-black font-medium text-base px-2 py-6 inline-block border-b-2 border-transparent hover:border-black transition-colors"
                  >
                    {link}
                  </a>
                </div>
              ))}
            </nav>

            {/* Right Side Icons */}
            <div className="flex items-center space-x-3">
              {/* Search Bar - Desktop */}
              <div className="hidden md:flex items-center bg-gray-100 rounded-full px-2 py-2 hover:bg-gray-200 transition-colors">
                <Search className="w-5 h-5 text-gray-600 mr-2" />
                <input
                  type="text"
                  placeholder="Search"
                  className="bg-transparent outline-none text-sm text-gray-700 placeholder-gray-500 w-30"
                />
              </div>

              {/* Mobile Search Icon */}
              <Search className="w-6 h-6 text-black md:hidden" />

              {/* Star icon */}
              <GiDrippingStar className="w-6 h-6" />

              {/* Favorites Icon - Desktop only */}
              <PiHeart className="w-6 h-6 text-black hidden md:block" />

              {/* Person Icon - Mobile only */}
              <GoPerson className="w-6 h-6" />

              {/* Shopping Bag Icon */}
              <LiaLockSolid className="w-6 h-6 text-black" />

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden"
              >
                <Menu className="w-6 h-6 text-black" />
              </button>
            </div>
          </div>
        </div>

        {/* Dropdown Menu - Desktop */}
        {hoveredMenu && menuData[hoveredMenu] && (
          <div
            className="hidden lg:block absolute left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50"
            onMouseEnter={() => setHoveredMenu(hoveredMenu)}
            onMouseLeave={() => setHoveredMenu(null)}
          >
            <div className="max-w-360 mx-auto px-10 py-12">
              <div
                className={`grid gap-8 ${
                  menuData[hoveredMenu].columns.length === 5
                    ? "grid-cols-5"
                    : "grid-cols-5"
                }`}
              >
                {menuData[hoveredMenu].columns.map((column, idx) => (
                  <div key={idx}>
                    <h3 className="font-medium text-black mb-4 text-base">
                      {column.title}
                    </h3>
                    <ul className="space-y-2">
                      {column.links.map((link, linkIdx) => (
                        <li key={linkIdx}>
                          <a
                            href="#"
                            className="text-gray-500 hover:text-black text-sm transition-colors block"
                          >
                            {link}
                          </a>
                        </li>
                      ))}
                    </ul>

                    {/* Sub Column */}
                    {column.subColumn && (
                      <div className="mt-6">
                        <h3 className="font-medium text-black mb-4 text-base">
                          {column.subColumn.title}
                        </h3>
                        <ul className="space-y-2">
                          {column.subColumn.links.map((link, linkIdx) => (
                            <li key={linkIdx}>
                              <a
                                href="#"
                                className="text-gray-500 hover:text-black text-sm transition-colors block"
                              >
                                {link}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute right-0 top-0 h-full w-85 bg-white overflow-y-auto shadow-2xl">
            {/* Mobile Menu Header */}
            <div className="flex items-center justify-end px-10 py-5">
              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="w-6 h-6 text-black" strokeWidth={1.5} />
              </button>
            </div>

            {/* Mobile Menu Content */}
            <div className="px-10 py-8">
              {/* Main Navigation */}
              <nav className="space-y-0 border-b border-gray-200 pb-10">
                {navLinks.map((link) => (
                  <div key={link}>
                    <button
                      onClick={() => toggleMobileSubmenu(link)}
                      className="w-full flex items-center justify-between py-2 text-xl text-black hover:text-gray-600"
                    >
                      {link}
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </div>
                ))}
              </nav>

              {/* Brand Links */}
              <div className="pt-10 space-y-5 pb-10 border-b border-gray-200">
                <a
                  href="#"
                  className="flex items-center space-x-3 text-black hover:text-gray-600"
                >
                  <SiJordan className="h-5 w-5" />
                  <span className="text-base">Jordan</span>
                </a>
                <a
                  href="#"
                  className="flex items-center space-x-3 text-black hover:text-gray-600"
                >
                  <img src={Converse} className="h-5 w-5" />
                  <span className="text-base">Converse</span>
                </a>
              </div>

              {/* Nike Member Section */}
              <div className="pt-10 pb-8">
                <p className="text-xl text-gray-600 mb-2 leading-relaxed">
                  Become a Nike Member for the best products, inspiration and
                  stories in sport.{" "}
                  <a href="#" className="text-black">
                    Learn more
                  </a>
                </p>
                <div className="mt-8 mr-4 ">
                  <button className=" bg-black mr-2 text-white rounded-full py-2 text-lg px-5 font-medium hover:bg-gray-800">
                    Join Us
                  </button>
                  <button className=" border py-2 px-5 border-gray-300 text-black rounded-full text-lg font-medium hover:bg-gray-50">
                    Sign In
                  </button>
                </div>
              </div>

              {/* Bottom Links */}
              <div className="space-y-6 pt-4">
                <a
                  href="#"
                  className="flex items-center space-x-3 text-black hover:text-gray-600"
                >
                  <BsQuestionCircle className="w-5 h-6" />
                  <span className="text-base">Help</span>
                </a>

                <a
                  href="#"
                  className="flex items-center space-x-3 text-black hover:text-gray-600"
                >
                  <LiaLockSolid className="w-6 h-6" />
                  <span className="text-base">Bag</span>
                </a>

                <a
                  href="#"
                  className="flex items-center space-x-3 text-black hover:text-gray-600"
                >
                  <LiaBoxSolid className="w-6 h-6" />
                  <span className="text-base">Orders</span>
                </a>
                <a
                  href="#"
                  className="flex items-center space-x-3 text-black hover:text-gray-600"
                >
                  <PiStorefrontLight className="w-6 h-6" />
                  <span className="text-base">Find a Store</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
