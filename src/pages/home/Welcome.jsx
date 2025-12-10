import { useState, useEffect } from "react";
import { Phone, Heart } from "lucide-react";
import { Link } from "react-router-dom";

export default function WelcomeSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="w-full bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {/* Icon with gradient background */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-[#67dcff] to-[#587dff] rounded-full flex items-center justify-center shadow-lg">
              <Heart className="w-10 h-10 text-white" />
            </div>
          </div>

          {/* Title with gradient accent */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-gray-800 mb-6">
            Compassionate <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#67dcff] to-[#587dff]">Funeral Services</span>
          </h1>

          {/* Description with better spacing */}
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto mb-10 lg:mb-12 leading-relaxed">
            We provide dignified funeral services with respect and care. 
            Our services include freezer boxes, funeral arrangements, 
            cremation support, and transportation during your time of need.
          </p>

          {/* Service List with better styling */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10 lg:mb-12 max-w-4xl mx-auto">
            <div className="py-4 px-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg text-gray-700 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
              <div className="font-medium">Freezer Box</div>
            </div>
            <div className="py-4 px-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg text-gray-700 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
              <div className="font-medium">Funeral Arrangements</div>
            </div>
            <div className="py-4 px-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg text-gray-700 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
              <div className="font-medium">Cremation Support</div>
            </div>
            <div className="py-4 px-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg text-gray-700 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
              <div className="font-medium">Transportation</div>
            </div>
          </div>

          {/* CTA Buttons with improved styling */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/services">
              <button className="w-full sm:w-auto bg-gradient-to-r from-[#587dff] to-[#67dcff] text-white px-8 py-3 rounded-lg hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 font-medium">
                Our Services
              </button>
            </Link>
            <Link to="/contact">
              <button className="w-full sm:w-auto border-2 border-[#587dff] text-[#587dff] px-8 py-3 rounded-lg hover:bg-[#587dff] hover:text-white transition-all duration-300 flex items-center justify-center gap-2 font-medium">
                <Phone className="w-4 h-4" />
                Contact Us
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};