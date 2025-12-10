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
    <section className="relative w-full h-80 sm:h-80 md:h-96 lg:min-h-screen overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
        style={{ backgroundImage: `url(${images[index]})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 sm:bg-black/50 md:bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 md:pt-32 pb-16 sm:pb-20 text-left">
        <div className="max-w-4xl">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-serif text-white mb-4 sm:mb-6 mt-4 leading-tight md:mt-30">
            Standing With You in Every Moment.
        
          </h1>

      <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 mb-6 sm:mb-5 max-w-2xl ">
We provide compassionate 24/7 funeral support, ensuring dignity, care, and comfort for you and your loved ones during difficult times.

</p>


          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link to="/contact" className="w-auto">
              <button className="w-auto px-3 py-2 sm:px-6 sm:py-3 bg-gradient-to-r from-[#587dff] to-[#67dcff] text-white rounded-lg font-semibold hover:bg-gray-700 transition duration-300 shadow-lg text-sm sm:text-base">
                Contact Us
              </button>
            </Link>
          
          </div>
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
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
