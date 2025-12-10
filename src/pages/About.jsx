import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Users, Clock, Award, Phone, ArrowRight, CheckCircle, Shield, Zap, Activity, Star, Ambulance, AlertCircle, Lightbulb, Target, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("mission");
  const [statsVisible, setStatsVisible] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const statsRef = useRef(null);

  useEffect(() => setIsVisible(true), []);
  useEffect(() => window.scrollTo(0, 0), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setStatsVisible(true);
      },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => statsRef.current && observer.unobserve(statsRef.current);
  }, []);

  const stats = [
    { value: 5, suffix: "+", label: "Years of Service", icon: Clock },
    { value: 400, suffix: "+", label: "Bodies Preserved", icon: Heart },
    { value: 24, suffix: "/7", label: "Availability", icon: Zap },
    { value: 100, suffix: "%", label: "Satisfaction", icon: Shield },
  ];

  const howWeHelp = [
    { title: "Immediate Response", desc: "We respond promptly to your call, providing immediate assistance and guidance.", icon: Phone },
    { title: "Dignified Preservation", desc: "Our state-of-the-art freezer boxes ensure dignified preservation with utmost respect.", icon: Shield },
    { title: "Comprehensive Support", desc: "From transportation to paperwork, we handle all arrangements with care.", icon: Users },
    { title: "Respectful Transportation", desc: "Our specialized vehicles ensure safe and respectful transportation for your loved one.", icon: Ambulance },
  ];

  const testimonials = [
    { name: "Anjali Mehta", text: "Their compassionate service and attention to detail during our difficult time provided immense comfort. They handled everything with dignity and respect.", rating: 5 },
    { name: "Rohit Sharma", text: "A very professional and respectful team. They responded quickly and provided a well-maintained freezer box. Truly dependable service.", rating: 5 },
    { name: "Fatima Begum", text: "They respected our religious traditions throughout the process. The team was knowledgeable about our customs and ensured everything was handled according to our beliefs.", rating: 5 },
  ];

  const nextTestimonial = () => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const AnimatedCounter = ({ value, suffix }) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
      if (statsVisible) {
        const duration = 2000;
        const increment = value / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= value) {
            setCount(value);
            clearInterval(timer);
          } else {
            setCount(Math.ceil(current));
          }
        }, 16);
        return () => clearInterval(timer);
      }
    }, [statsVisible, value]);
    return <>{count}{suffix}</>;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/omicron banner/6.png" alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/70 to-gray-900/95"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <motion.h1 
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-serif leading-tight mt-20"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Dignified Care in <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#67dcff] to-[#587dff]">Difficult Times</span>
          </motion.h1>
          <motion.p 
            className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
We provide compassionate, professional funeral services with utmost respect and dignity.          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.4 }}>
         
          </motion.div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <motion.h2 
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 font-serif"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                Who We Are
              </motion.h2>
              <div className="space-y-4 sm:space-y-6">
                {[
                  { title: "Our Mission", icon: Heart, text: "To provide dignified, hygienic, and reliable preservation services that support families with compassion and respect during their most difficult moments." },
                  { title: "Our Vision", icon: Activity, text: "To become the most trusted provider of dignified preservation services by upholding unwavering standards of care and offering families a sense of peace." },
                  { title: "Our Values", icon: Shield, text: "Compassion, Excellence, Reliability, and Transparency guide every action we take, ensuring families receive the highest standard of care." },
                ].map((item, index) => (
                  <motion.div key={index} className="flex gap-4" whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 20 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                    <div className="w-12 h-12 bg-gradient-to-r from-[#587dff] to-[#67dcff] rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600 text-sm sm:text-base">{item.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div className="relative lg:block flex justify-center" initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <img src="/blog-img/11.jpg" alt="About Us" className="rounded-2xl shadow-2xl max-w-sm lg:max-w-none" />
              {/* Responsive positioning for the overlay card */}
              <div className="absolute bg-gradient-to-r from-[#587dff] to-[#67dcff] text-white p-4 sm:p-6 rounded-2xl shadow-xl max-w-xs -bottom-4 sm:-bottom-6 lg:-bottom-6 right-4 sm:right-6 lg:right-6">
                <h4 className="font-bold text-base sm:text-lg mb-1 sm:mb-2">Available 24/7</h4>
                <p className="text-xs sm:text-sm">We are here for you anytime, day or night.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Impact / Stats Section */}
      <section ref={statsRef} className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-[#587dff] to-[#67dcff] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 font-serif"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Our Impact in Numbers
          </motion.h2>
          <p className="text-base sm:text-lg text-gray-100 mb-8 sm:mb-12 max-w-2xl mx-auto">A testament to our commitment and dedication to serving families with care.</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div 
                  key={index} 
                  className="bg-white/10 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-white/20"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Icon className="w-8 h-8 sm:w-10 sm:h-10 mx-auto mb-4 text-white/80" />
                  <div className="text-3xl sm:text-4xl font-bold mb-2">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-white/80 text-sm sm:text-base">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How We Help Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <motion.h2 
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-serif"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              How We Help You
            </motion.h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">Our process is designed to provide support and ease the burden on your family.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {howWeHelp.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div 
                  key={index} 
                  className="text-center group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-[#587dff]/10 to-[#67dcff]/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-5 group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-[#587dff]" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 text-sm sm:text-base">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <motion.h2 
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-serif"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              What Our Families Say
            </motion.h2>
          </div>
          <div className="relative">
            <button onClick={prevTestimonial} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow -translate-x-4 lg:-translate-x-12">
              <ChevronLeft className="w-6 h-6 text-[#587dff]" />
            </button>
            <button onClick={nextTestimonial} className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow translate-x-4 lg:translate-x-12">
              <ChevronRight className="w-6 h-6 text-[#587dff]" />
            </button>
            <AnimatePresence mode="wait">
              <motion.div 
                key={currentTestimonial}
                className="bg-white p-6 sm:p-8 lg:p-12 rounded-2xl shadow-xl text-center"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex justify-center mb-4 sm:mb-6">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-base sm:text-xl text-gray-700 mb-6 sm:mb-8 italic">"{testimonials[currentTestimonial].text}"</p>
                <p className="font-bold text-base sm:text-lg text-gray-900">- {testimonials[currentTestimonial].name}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-[#587dff] to-[#67dcff] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <motion.h2 
                className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 font-serif"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                We Are Here To <span className="text-gray-200">Support You</span>
              </motion.h2>
              <p className="text-base sm:text-lg text-gray-100 mb-6 sm:mb-8">If you need our services, please don't hesitate to reach out. Our compassionate team is available 24/7 to assist you.</p>
              <Link to="/contact" className="bg-white text-[#587dff] px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 inline-flex items-center">
                <Phone className="w-5 h-5 mr-2" />
                Contact Us Now
              </Link>
            </div>
            <motion.div 
              className="bg-white/10 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-white/20"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Send Us a Message</h3>
              <form className="space-y-4">
                <input type="text" placeholder="Your Name" className="w-full p-3 rounded-lg bg-white/20 border border-white/30 placeholder-gray-300 text-white" />
                <input type="tel" placeholder="Your Phone Number" className="w-full p-3 rounded-lg bg-white/20 border border-white/30 placeholder-gray-300 text-white" />
                <textarea placeholder="Your Message" rows="4" className="w-full p-3 rounded-lg bg-white/20 border border-white/30 placeholder-gray-300 text-white"></textarea>
                <button type="submit" className="w-full bg-white text-[#587dff] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">Send Message</button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}