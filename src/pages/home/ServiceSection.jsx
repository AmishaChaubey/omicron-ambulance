import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, Truck, Box, Flame } from "lucide-react";

const ServiceSection = () => {
  const [activeCard, setActiveCard] = useState(null);

  const services = [
    {
      img: "/blog-img/3.jpg",
      icon: <Box className="w-6 h-6" />,
      title: "Freezer Box on Rent",
      description:
        "Premium quality freezer boxes with temperature control to preserve the deceased with dignity and respect.",
      link: "/services",
      features: ["Temperature controlled", "Available 24/7", "Various sizes"]
    },
    {
      img: "/blog-img/7.jpg",
      icon: <Heart className="w-6 h-6" />,
      title: "Funeral Box Services",
      description: "Elegant and respectful funeral boxes designed to provide a dignified final resting place.",
      link: "/services",
      features: ["Premium materials", "Custom designs", "Cultural respect"]
    },
    {
      img: "/blog-img/8.jpg",
      icon: <Flame className="w-6 h-6" />,
      title: "Cremation Assistance",
      description: "Complete support for cremation ceremonies, including arrangements and documentation.",
      link: "/services",
      features: ["Full ceremony support", "Documentation help", "Cultural guidance"]
    },
    {
      img: "/blog-img/9.jpg",
      icon: <Truck className="w-6 h-6" />,
      title: "Body Transportation",
      description: "Dignified and respectful transportation services ensuring safe and proper handling.",
      link: "/services",
      features: ["Specialized vehicles", "Professional staff", "City-wide coverage"]
    }
  ];

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-gray-50 to-blue-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-64 h-64 bg-[#587dff] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#67dcff] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-block px-4 py-2 bg-gradient-to-r from-[#587dff]/10 to-[#67dcff]/10 text-[#1f40b8] rounded-full text-sm font-semibold mb-4 border border-[#587dff]/20">
            OUR SERVICES
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 font-serif">
            Compassionate <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#587dff] to-[#67dcff]">Funeral Services</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            Providing dignified and respectful services during difficult times with professional care and attention to detail.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const isActive = activeCard === index;

            return (
              <div
                key={index}
                onMouseEnter={() => setActiveCard(index)}
                onMouseLeave={() => setActiveCard(null)}
                className={`relative group rounded-2xl overflow-hidden bg-white shadow-lg transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl border border-gray-100`}
              >
                {/* Card Header with Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.img}
                    alt={service.title}
                    className={`w-full h-full object-cover transition-all duration-700 ${
                      isActive ? "scale-110" : "scale-100"
                    }`}
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-70"></div>
                  
                  {/* Icon Badge */}
                  <div className={`absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-500 ${
                    isActive ? "scale-110 rotate-12" : "scale-100 rotate-0"
                  }`}>
                    <div className="text-[#587dff]">
                      {service.icon}
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 sm:p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#587dff] transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4">
                    {service.description}
                  </p>
                  
                  {/* Features List */}
                  <ul className="mb-5 space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 bg-[#587dff] rounded-full mr-2"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Button */}
                  <Link 
                    to={service.link}
                    className={`w-full py-2.5 px-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                      isActive
                        ? "bg-gradient-to-r from-[#587dff] to-[#67dcff] text-white shadow-md"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Learn More
                    <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${
                      isActive ? "translate-x-1" : "translate-x-0"
                    }`} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      {/* Bottom CTA */}
<div className="mt-8 sm:mt-12 text-center px-4">
  <div className="inline-flex flex-col sm:flex-row items-center justify-center px-4 sm:px-6 py-4 sm:py-3 bg-white rounded-xl shadow-md border border-gray-200 gap-2 sm:gap-4">
    <span className="text-sm sm:text-base md:text-lg text-gray-700 font-medium">
      Need immediate assistance?
    </span>
    <Link
      to="/contact"
      className="text-[#587dff] font-bold hover:underline flex items-center gap-1 text-sm sm:text-base md:text-lg"
    >
      Contact Us
      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
    </Link>
  </div>
</div>

      </div>
    </section>
  );
};

export default ServiceSection;