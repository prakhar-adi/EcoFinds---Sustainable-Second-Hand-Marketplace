import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <Navbar />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Main Content Area */}
      <main className="flex-grow container mx-auto px-4 py-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-green-800 mb-4">Why Choose EcoFinds?</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            EcoFinds is more than just a marketplace - it's a movement towards sustainable consumption 
            and reducing our environmental footprint. Join thousands of eco-conscious shoppers making 
            a difference one purchase at a time.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🌍</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Reduce Waste</h3>
            <p className="text-gray-600">Extend the life of products and keep them out of landfills.</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💰</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Save Money</h3>
            <p className="text-gray-600">Find quality items at a fraction of the original price.</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🤝</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Build Community</h3>
            <p className="text-gray-600">Connect with like-minded individuals who care about sustainability.</p>
          </div>
        </div>
        
        <div className="text-center">
          <h2 className="text-2xl font-bold text-green-800 mb-6">Ready to make a difference?</h2>
          <div className="flex justify-center gap-4">
            <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-300">
              Browse Items
            </button>
            <button className="border-2 border-green-600 text-green-600 hover:bg-green-50 font-semibold py-3 px-8 rounded-lg transition duration-300">
              Sign Up Now
            </button>
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}