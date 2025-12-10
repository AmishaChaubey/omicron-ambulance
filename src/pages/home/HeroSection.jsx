import { useState, useEffect } from "react";
import { Phone } from "lucide-react";
import { Link } from "react-router-dom";

const images = ["/2.png", "/3.png", "/4.png"];

export default function WelcomeSection() {
  const [index, setIndex] = useState(0);

  // Auto-slide every 4s
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    // Container remains full screen
    <section className="relative w-full min-h-screen overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
        style={{ backgroundImage: `url(${images[index]})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* 
        CHANGES:
        1. Replaced `text-center` with `text-left` to left-align all text
        2. Adjusted the container positioning to maintain responsiveness
      */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 pt-32 pb-20 text-left mt-10">
        <div className="max-w-4xl">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-6 leading-tight">
  Standing With You in Every Moment.
  <span className="text-gray-300 block sm:inline">24/7 Funeral & Cremation Support</span>
</h1>


      <p className="text-base sm:text-lg md:text-xl text-white/90 mb-8 max-w-2xl">
  During moments of loss, we stand beside you with compassion and care. 
  Our team is available 24/7 to provide dignified and seamless funeral support.
</p>


        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/services" className="w-auto">
            <button className="w-auto px-6 py-3 bg-gradient-to-r from-[#587dff] to-[#67dcff] text-white rounded-lg font-semibold hover:bg-gray-700 transition duration-300 shadow-lg">
              Our Services
            </button>
          </Link>
          <Link to="/contact" className="w-auto">
            <button className="w-auto px-6 py-3 bg-white text-gray-800 rounded-lg font-semibold hover:bg-gray-100 transition duration-300 shadow-lg flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" />
              Contact Us
            </button>
          </Link>
        </div>
        </div>
      </div>

      {/* Pagination Dots - remain centered */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setIndex(idx)}
            className={`h-2 sm:h-3 rounded-full transition-all ${
              idx === index 
                ? "bg-white w-6 sm:w-8" 
                : "bg-white/50 w-2 sm:w-3"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          ></button>
        ))}
      </div>
    </section>
  );
}