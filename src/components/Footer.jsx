import React from 'react';

export default function Footer() {
  const footerSections = [
    {
      title: "Featured",
      links: ["Air Force 1", "Jordan 1", "Air Max Dn", "Vomero"]
    },
    {
      title: "Shoes",
      links: ["All Shoes", "Jordan Shoes", "Running Shoes", "Basketball Shoes"]
    },
    {
      title: "Clothing",
      links: ["All Clothing", "Tops & T-Shirts", "Shorts", "Hoodies & Pullovers"]
    },
    {
      title: "Kids",
      links: ["Infant & Toddler Shoes", "Kids Shoes", "Kids Basketball Shoes", "Kids Running Shoes"]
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
      {/* Top Footer Section */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-gray-200">
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-base font-medium text-black mb-8">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#" className="text-sm font-semibold text-gray-600 hover:text-black transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Footer Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pt-12 pb-8">
          {resourcesSection.map((section, index) => (
            <div key={index}>
              <h3 className="text-base font-medium text-black mb-8">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#" className="text-sm font-semibold text-gray-600 hover:text-black transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Location Selector */}
        <div className="flex justify-end pb-8">
          <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-black">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" strokeWidth="2"/>
              <path strokeWidth="2" d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
            United States
          </button>
        </div>

        {/* Bottom Links */}
        <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-gray-200 text-xs text-gray-600">
          <span>© 2025 Nike, Inc. All Rights Reserved</span>
          <a href="#" className="hover:text-black flex items-center gap-1">
            Guides
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
            </svg>
          </a>
          <a href="#" className="hover:text-black">Terms of Sale</a>
          <a href="#" className="hover:text-black">Terms of Use</a>
          <a href="#" className="hover:text-black">Nike Privacy Policy</a>
          <a href="#" className="hover:text-black flex items-center gap-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
            </svg>
            Your Privacy Choices
          </a>
          <a href="#" className="hover:text-black">CA Supply Chains Act</a>
        </div>
      </div>
    </footer>
  );
}