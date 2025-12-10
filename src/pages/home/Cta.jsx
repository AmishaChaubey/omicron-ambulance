import { Link } from "react-router-dom";

export default function CallToAction() {
  return (
    <section
      className="relative w-full overflow-hidden py-16 sm:py-20 lg:py-24"
      style={{
        background: `linear-gradient(135deg, #587dff 0%, #67dcff 100%)`,
      }}
    >
      {/* Subtle Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Reversed Layout: Content on Left, Image on Right */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
          
          {/* Right Content */}
          <div className="w-full lg:w-1/2 text-white flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* New Badge */}
            <div className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold bg-white/20 backdrop-blur-sm border border-white/30 mb-4">
              <span className="w-2 h-2 rounded-full mr-2 bg-white animate-pulse"></span>
              24/7 PRESERVATION SERVICE
            </div>

            {/* New Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
              Preserving Dignity, <span className="font-serif">Providing Care</span>
            </h2>

            {/* New Description */}
            <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-8">
              In your time of need, our compassionate team provides professional and respectful freezer box services, ensuring dignified preservation for your loved ones.
            </p>

            {/* New Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link to="/services">
                <button className="group w-full sm:w-auto bg-white text-[#587dff] px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center">
                  Learn More
                  <svg
                    className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </Link>

              <Link to="/contact">
                <button className="group w-full sm:w-auto border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-[#587dff] transition-all duration-300 flex items-center justify-center">
                  📅 Book Service
                </button>
              </Link>
            </div>

            {/* Trust Indicators - Unchanged but fit well */}
            <div className="flex flex-wrap gap-4 mt-8 text-white/80 text-sm">
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Certified Service
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                24/7 Available
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                </svg>
                Professional Team
              </div>
            </div>
          </div>

          {/* Left side visual */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative group">
              
              {/* New Hover Glow Effect */}
              <div
                className="absolute -inset-4 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-2xl rounded-2xl"
              ></div>

              {/* New Image Card */}
              <div className="relative bg-white rounded-2xl p-6 shadow-2xl transition-transform duration-500 group-hover:-translate-y-3">
                <img
                  className="w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 object-contain"
                  src="/blog-img/10.jpg"
                  alt="Freezer Box Service"
                />
              </div>

              {/* New Badge */}
              <div
                className="absolute -bottom-4 right-4 left-4 transform -translate-x-0 px-4 py-2 rounded-lg text-white font-bold text-sm shadow-lg bg-gray-900 text-center"
              >
                🕊️ Dignity Preserved
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}