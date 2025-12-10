import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Users, Award, Heart, Shield, Truck, Star, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const WhyChooseUs = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const services = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Compassionate Care",
      description: "We provide gentle, respectful handling of your loved ones with the utmost dignity and compassion during this difficult time.",
      bgIcon: "bg-gradient-to-r from-[#587dff] to-[#67dcff]"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Modern Preservation",
      description: "State-of-the-art freezer boxes and mortuary equipment ensuring proper preservation with complete respect for cultural and religious customs.",
      bgIcon: "bg-gradient-to-r from-[#587dff] to-[#67dcff]"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "24/7 Immediate Response",
      description: "Our team is available round-the-clock to provide prompt assistance whenever you need us, without delay.",
      bgIcon: "bg-gradient-to-r from-[#587dff] to-[#67dcff]"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Trained Professionals",
      description: "Experienced staff who understand the importance of respectful service and provide support with sensitivity.",
      bgIcon: "bg-gradient-to-r from-[#587dff] to-[#67dcff]"
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Complete Transportation",
      description: "Specialized vehicles for dignified transportation of the deceased from any location to our facilities.",
      bgIcon: "bg-gradient-to-r from-[#587dff] to-[#67dcff]"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Full Funeral Support",
      description: "Comprehensive assistance with all aspects of funeral arrangements, from documentation to ceremony coordination.",
      bgIcon: "bg-gradient-to-r from-[#587dff] to-[#67dcff]"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <div className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-64 h-64 bg-[#587dff] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#67dcff] rounded-full blur-3xl"></div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-serif">
        {/* Section Header */}
        <motion.div
          className="mb-12 sm:mb-16 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-4 py-2 bg-gradient-to-r from-[#587dff]/10 to-[#67dcff]/10 text-[#1f40b8] rounded-full text-sm font-semibold mb-4 border border-[#587dff]/20">
            WHY CHOOSE US
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Providing <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#587dff] to-[#67dcff]">Dignified Services</span> When You Need Support
          </h2>
          <p className="text-gray-600 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            We understand the importance of respectful and dignified funeral services. Our team is committed to providing compassionate support during your time of need.
          </p>
        </motion.div>

        {/* Service Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer relative overflow-hidden border border-gray-100"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Background Decoration */}
              <div
                className={`absolute top-0 right-0 w-32 h-32 ${service.bgIcon} opacity-5 blur-2xl transform translate-x-1/2 -translate-y-1/2`}
              ></div>

              {/* Icon */}
              <div
                className={`w-16 h-16 ${service.bgIcon} rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg relative z-10`}
              >
                {service.icon}
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#587dff] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4">
                  {service.description}
                </p>
               
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA with Testimonial */}
        <motion.div
          className="mt-16 sm:mt-20 bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 border border-gray-100"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-[#587dff] to-[#67dcff] rounded-full flex items-center justify-center text-white shadow-lg">
                <Star className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>
            </div>
            <div className="flex-grow text-center md:text-left">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Trusted by Families</h3>
              <p className="text-gray-600 text-base sm:text-lg mb-4">
                "Their compassionate service and attention to detail during our difficult time provided immense comfort. They handled everything with dignity and respect."
              </p>
              <div className="flex items-center justify-center md:justify-start gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-[#587dff] text-[#587dff]" />
                ))}
                <span className="ml-2 text-gray-600 font-medium">5.0 (127+ reviews)</span>
              </div>
            </div>
            <div className="flex-shrink-0">
             <Link to='/contact'><button className="px-6 py-3 bg-gradient-to-r from-[#587dff] to-[#67dcff] text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                Contact Us
              </button></Link> 
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default WhyChooseUs;