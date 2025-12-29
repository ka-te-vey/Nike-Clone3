import React from 'react';
import { TbWorld } from "react-icons/tb";
import Privacy from "../../src/assets/privacy.png";

export default function Footer() {
  const [openSection, setOpenSection] = React.useState(null);

  const toggleSection = (index) => {
    setOpenSection(openSection === index ? null : index);
  };

  const footerSections = [
    {
      title: "Featured",
      links: ["Air Force 1", "Jordan 1", "Air Max Dn", "Vomero"],
      dropdownLinks: ["Air Force 1", "Jordan 1", "Air Max Dn", "Vomero", "Metcon", "Air Max 270", "Air Max 90", "Blazer", "Pegasus"]
    },
    {
      title: "Shoes",
      links: ["All Shoes", "Jordan Shoes", "Running Shoes", "Basketball Shoes"],
      dropdownLinks: ["All Shoes", "Jordan Shoes", "Running Shoes", "Basketball Shoes", "Tennis Shoes", "Training Shoes", "Custom Shoes", "Sale Shoes", "Soccer Cleats"]
    },
    {
      title: "Clothing",
      links: ["All Clothing", "Tops & T-Shirts", "Shorts", "Hoodies & Pullovers"],
      dropdownLinks: ["All Clothing", "Tops & T-Shirts", "Shorts", "Hoodies & Pullovers", "Joggers & Sweatpants", "Sports Bras", "Pants & Tights", "Socks", "Yoga", "NikeLab", "Plus Size", "Big & Tall", "Sale Clothing"]
    },
    {
      title: "Kids",
      links: ["Infant & Toddler Shoes", "Kids Shoes", "Kids Basketball Shoes", "Kids Running Shoes"],
      dropdownLinks: ["Infant & Toddler Shoes", "Kids Shoes", "Kids Basketball Shoes", "Kids Running Shoes", "Kids Jordan Shoes", "Kids Clothing", "Kids Backpacks", "Kids Socks", "Kids Sale"]
    }
  ];

  const resourcesSection = [
    {
      title: "Resources",
      links: ["Gift Cards", "Find a Store", "Membership", "Nike Journal", "Site Feedback"]
    },
    {
      title: "Help",
      links: ["Get Help", "Order Status", "Shipping and Delivery", "Returns", "Order Cancellation", "Payment Options", "Gift Card Balance", "Contact Us"]
    },
    {
      title: "Company",
      links: ["About Nike", "News", "Careers", "Investors", "Purpose", "Sustainability", "Accessibility"]
    },
    {
      title: "Promotions & Discounts",
      links: ["Student", "Military", "Teacher", "First Responders & Medical Professionals", "Birthday"]
    }
  ];

  return (
    <footer className="bg-white">
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Top Footer Section - Desktop */}
        <div className="hidden md:grid grid-cols-4 gap-24 px-32 pb-20 border-b border-gray-200 group">
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-xl font-semibold text-black mb-6 cursor-pointer">{section.title}</h3>
              <ul className="space-y-5 group-hover:hidden">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#" className="text-md font-medium text-gray-500 hover:text-black transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
              {/* Dropdown Menu */}
              <div className="hidden group-hover:block">
                <ul className="space-y-3">
                  {section.dropdownLinks.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a href="#" className="text-sm font-medium text-gray-500 hover:text-black transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Top Footer Section - Mobile */}
        <div className="md:hidden pb-20 border-b border-gray-200">
          {footerSections.map((section, index) => (
            <div key={index} className="py-4">
              <h3 className="text-xl font-semibold text-black">{section.title}</h3>
            </div>
          ))}
        </div>

        {/* Bottom Footer Section */}
        <div className="md:flex md:justify-between pt-6 pb-16">
          {resourcesSection.map((section, index) => (
            <div key={index} className="border-b md:border-b-0 border-gray-200 py-8 md:py-0">
              <div 
                className="flex justify-between items-center cursor-pointer md:cursor-default"
                onClick={() => toggleSection(index)}
              >
                <h3 className="text-sm font-semibold text-black md:mb-8">{section.title}</h3>
                <svg 
                  className={`w-5 h-5 md:hidden transition-transform ${openSection === index ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
                </svg>
              </div>
              <ul className={`space-y-3 mt-6 mb-4 md:mt-0 ${openSection === index ? 'block' : 'hidden md:block'}`}>
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#" className="text-sm font-medium text-gray-500 hover:text-black">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          
          {/* Location Selector */}
          <div className="flex items-start py-4 md:py-0 border-b md:border-b-0 border-gray-200">
            <button className="flex items-center mb-2 mt-2 gap-2 text-sm font-medium text-gray-500 hover:text-black">
              <TbWorld className='w-4 h-4'/>
              United States
            </button>
          </div>
        </div>

        {/* Bottom Links */}
        <div className="flex flex-col md:flex-row md:flex-wrap md:items-center md:mt-4 -mt-7.5 gap-4 text-md font-medium text-gray-500">
          <span>© 2025 Nike, Inc. All Rights Reserved</span>
          <div className="relative group md:group">
            <a href="#" className="hover:text-black flex items-center gap-1" onClick={(e) => {
              if (window.innerWidth < 768) {
                e.preventDefault();
                const dropdown = e.currentTarget.nextElementSibling;
                dropdown.classList.toggle('hidden');
              }
            }}>
              Guides
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </a>
            {/* Dropdown Menu */}
            <div className="hidden md:group-hover:block absolute left-0 bottom-full mb-2 bg-white border border-gray-200 rounded shadow-lg py-2 w-48 z-10">
              <a href="#" className="block px-4 py-2 text-sm text-gray-500 hover:bg-gray-100">Nike Air</a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-500 hover:bg-gray-100">Nike Air Force 1</a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-500 hover:bg-gray-100">Nike Air Max</a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-500 hover:bg-gray-100">Nike FlyEase</a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-500 hover:bg-gray-100">Nike Flyknit</a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-500 hover:bg-gray-100">Nike Free</a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-500 hover:bg-gray-100">Nike React</a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-500 hover:bg-gray-100">Nike Vaporfly</a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-500 hover:bg-gray-100">Nike ZoomX</a>
              <a href="#" className="block px-4 py-2 text-sm text-gray-500 hover:bg-gray-100">Space Hippie</a>
            </div>
          </div>
          <a href="#" className="hover:text-black">Terms of Sale</a>
          <a href="#" className="hover:text-black">Terms of Use</a>
          <a href="#" className="hover:text-black">Nike Privacy Policy</a>
          <a href="#" className="hover:text-black flex items-center gap-1">
            <img src={Privacy} alt="Privacy" className="w-6 h-6" />
            Your Privacy Choices
          </a>
          <a href="#" className="hover:text-black">CA Supply Chains Act</a>
        </div>
      </div>
    </footer>
  );
}