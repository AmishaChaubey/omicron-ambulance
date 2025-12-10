import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(2);

  const testimonials = [
    {
      name: "MEENA PATEL",
      text: "When we lost my father, their team responded within 30 minutes. The freezer box was immaculate and their staff handled everything with such dignity. It brought comfort during our most difficult time.",
      rating: 5,
      role: "Family Member"
    },
    {
      name: "DR. SANJAY VERMA",
      text: "As a medical professional, I'm impressed by their hygiene standards and preservation techniques. They maintain proper protocols while showing genuine compassion to grieving families.",
      rating: 5,
      role: "Medical Professional"
    },
    {
      name: "FATIMA BEGUM",
      text: "They respected our religious traditions throughout the process. The team was knowledgeable about our customs and ensured everything was handled according to our beliefs. Very grateful for their sensitivity.",
      rating: 5,
      role: "Client"
    },
    {
      name: "ROHIT SHARMA",
      text: "The freezer box rental service was exceptional - clean, well-maintained, and delivered promptly. Their 24/7 availability made a huge difference when we needed help urgently at 3 AM.",
      rating: 5,
      role: "Service Partner"
    },
    {
      name: "ANJALI KAPOOR",
      text: "From transportation to documentation, they handled every aspect professionally. Their staff showed such kindness and patience with our elderly family members during the arrangements.",
      rating: 5,
      role: "Family Member"
    },
    {
      name: "MICHAEL THOMAS",
      text: "I've recommended their services to three other families now. Their consistent quality and compassionate approach make them stand out. They truly understand what families need during loss.",
      rating: 5,
      role: "Community Leader"
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const getVisibleTestimonials = () => {
    return Array.from({ length: cardsPerView }, (_, i) =>
      testimonials[(currentIndex + i) % testimonials.length]
    );
  };

  // Responsive logic
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 640) setCardsPerView(1);
      else if (window.innerWidth < 1024) setCardsPerView(2);
      else setCardsPerView(2);
    };

    updateCardsPerView();
    window.addEventListener("resize", updateCardsPerView);
    return () => window.removeEventListener("resize", updateCardsPerView);
  }, []);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-r from-[#587dff] to-[#1f40b8] rounded-full mb-3">
            <Quote className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-3 font-serif">Client Experiences</h2>
          <p className="text-gray-600 max-w-xl mx-auto text-sm">
            Hear from those who have experienced our compassionate care
          </p>
        </div>

        <div className="relative">
          {/* Navigation */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-all hover:scale-110 -translate-x-3"
          >
            <ChevronLeft className="w-5 h-5 text-blue-600" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-all hover:scale-110 translate-x-3"
          >
            <ChevronRight className="w-5 h-5 text-blue-600" />
          </button>

          {/* Testimonials Cards */}
          <div className="grid gap-4 px-8">
            {getVisibleTestimonials().map((testimonial, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1 relative overflow-hidden"
              >
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-100 rounded-full -mr-12 -mt-12 opacity-30"></div>
                
                {/* Avatar and info */}
                <div className="flex items-start mb-4 relative z-10">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#587dff] to-[#1f40b8] rounded-full flex items-center justify-center text-white font-bold text-sm mr-3 flex-shrink-0">
                    {getInitials(testimonial.name)}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900">{testimonial.name}</h3>
                    <p className="text-gray-500 text-xs">{testimonial.role}</p>
                    {/* Rating stars */}
                    <div className="flex mt-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Testimonial text */}
                <p className="text-[#67dcff] text-sm leading-relaxed relative z-10">
                  "{testimonial.text}"
                </p>

                {/* Hover effect decoration */}
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500 to-indigo-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress dots */}
        <div className="flex justify-center mt-8 gap-1.5">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-gray-800 w-6"
                  : "bg-blue-200 hover:bg-blue-300 w-1.5"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}