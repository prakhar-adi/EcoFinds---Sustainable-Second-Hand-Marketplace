import React from 'react';

const HeroSection = () => {
  return (
    <section className="bg-green-50 py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between">
        {/* Left Content */}
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-green-800 mb-4">
            EcoFinds
          </h1>
          <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-green-700 mb-6">
            Sustainable Second-Hand Marketplace
          </h2>
          <p className="text-gray-700 text-lg mb-8">
            Join our community of conscious consumers. Buy and sell pre-loved items to reduce waste 
            and promote a circular economy. Find unique items while making a positive environmental impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300">
              Start Shopping
            </button>
            <button className="border-2 border-green-600 text-green-600 hover:bg-green-50 font-semibold py-3 px-6 rounded-lg transition duration-300">
              List an Item
            </button>
          </div>
        </div>
        
        {/* Right Content - Image Placeholder */}
        <div className="md:w-1/2 flex justify-center">
          <div className="w-full max-w-md h-64 md:h-80 bg-green-100 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-green-800 font-medium">EcoFinds Marketplace Preview</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;