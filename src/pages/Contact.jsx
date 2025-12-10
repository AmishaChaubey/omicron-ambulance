import React, { useState, useEffect, useRef } from 'react';
import { Phone, Mail, MapPin, ChevronDown, Send, User, MessageSquare, PhoneCall } from 'lucide-react';

export default function ContactPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => window.scrollTo(0, 0), []);

  const contactInfo = [
    {
      icon: PhoneCall,
      title: '24/7 Support Line',
      detail: '+91 9211975057',
      subdDetail: 'Available Round the Clock',
      color: '  bg-gradient-to-r from-[#67dcff] to-[#587dff]'
    },
    {
      icon: Mail,
      title: 'Email Support',
      detail: 'info@vinayambulance.in',
      subdDetail: 'Quick Response Guaranteed',
      color: '  bg-gradient-to-r from-[#67dcff] to-[#587dff]'
    },
    {
      icon: MapPin,
      title: 'Our Location',
      detail: 'Galaxy Diamond Plaza',
      subdDetail: 'Sec-4, Greater Noida, UP 201009',
      color: '  bg-gradient-to-r from-[#67dcff] to-[#587dff]'
    }
  ];

const faqs = [
  { 
    question: 'What is a freezer box and why is it used?', 
    answer: 'A freezer box is a temperature-controlled unit used to preserve a deceased person for several hours or days. It maintains low temperatures to prevent decomposition, especially during funeral arrangements or long-distance transport.' 
  },
  { 
    question: 'How fast can you arrange a freezer box on rent?', 
    answer: 'We provide immediate delivery, usually within 30–60 minutes across Noida, Greater Noida, and Delhi NCR. Emergency freezer box service is available 24/7.' 
  },
  { 
    question: 'Are your freezer boxes suitable for home use?', 
    answer: 'Yes, all our mortuary freezer boxes are compact, safe, and designed for home installation. Our team handles complete setup and ensures proper functioning.' 
  },
  { 
    question: 'Do you provide trained staff for installation?', 
    answer: 'Yes, our trained professionals deliver, install, and test the freezer box to ensure stable temperature and smooth operation.' 
  },
  { 
    question: 'What are the available freezer box sizes?', 
    answer: 'We offer 4ft, 6ft, and 7ft stainless-steel freezer boxes suitable for both residential and hospital use.' 
  },
  { 
    question: 'Are the freezer boxes sanitized before use?', 
    answer: 'Absolutely. Every freezer box is thoroughly sanitized with medical-grade disinfectants and inspected before delivery.' 
  },
  { 
    question: 'Do you offer transportation along with freezer box service?', 
    answer: 'Yes, we also provide ambulance and dead body transportation services for local and outstation travel.' 
  },
  { 
    question: 'What areas do you deliver to?', 
    answer: 'We serve all regions of Noida, Greater Noida, Ghaziabad, Delhi, Faridabad, Gurugram, and nearby NCR locations.' 
  },
  { 
    question: 'How do I book a freezer box on rent?', 
    answer: 'You can book instantly by calling our 24/7 helpline. We offer quick assistance, transparent pricing, and doorstep delivery.' 
  },
  { 
    question: 'What payment options are available?', 
    answer: 'We accept all modes of payment including UPI, cash, bank transfer, and card payments.' 
  }
];


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost/vinay ambulance/backend/send-mail.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      console.log("Contact form response:", data);

      if (data.success) {
        alert("✅ Message sent successfully! We’ll get back to you soon.");
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        alert("❌ Failed to send message: " + data.message);
      }
    } catch (error) {
      console.error("Contact form submission error:", error);
      alert("⚠️ Something went wrong. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
    <div
  className="
    relative overflow-hidden text-white mt-15
    h-64 sm:h-80 md:h-96 lg:min-h-screen
  "
>
  <div
    className="absolute inset-0 bg-cover bg-center bg-no-repeat md:bg-fixed"
    style={{ backgroundImage: "url('/omicron banner/7.png')" }}
  >
    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/95 via-gray-900/70 to-transparent"></div>
  </div>

  <div
    className={`relative max-w-7xl mx-auto px-6 h-full flex items-center transition-all duration-1000 ${
      isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
    }`}
  >
    <div className="w-full text-center">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 font-serif drop-shadow-lg">
        Contact{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#67dcff] to-[#587dff]">
          Us
        </span>
      </h1>

      <p className="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto mb-10 drop-shadow">
        We’re Here to Help—Contact Us Anytime
      </p>
    </div>
  </div>
</div>


      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <div key={index} className={`group bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-lg p-8 hover:-translate-y-3 transition-all border border-gray-100 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: `${index * 100}ms` }}>
                <div className={`w-16 h-16 bg-gradient-to-br ${info.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-3">{info.title}</h3>
                <p className="text-base font-semibold text-gray-800 mb-2">{info.detail}</p>
                <p className="text-sm text-gray-600">{info.subdDetail}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className={`bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-2xl p-10 border border-gray-100 transition-all ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Send Us a Message</h2>
            <p className="text-gray-600 mb-8">We'll respond within 24 hours</p>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full pl-12 pr-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl" placeholder="Enter your name" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full pl-12 pr-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl" placeholder="your.email@example.com" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Phone Number</label>
                <div className="relative">
                  <PhoneCall className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full pl-12 pr-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl" placeholder="+91 9999999999" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Subject</label>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="text" name="subject" value={formData.subject} onChange={handleInputChange} className="w-full pl-12 pr-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl" placeholder="What can we help you with?" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Message</label>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                  <textarea name="message" value={formData.message} onChange={handleInputChange} rows="4" className="w-full pl-12 pr-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl resize-none" placeholder="Please describe your requirements..."></textarea>
                </div>
              </div>

              <button type="submit" className="w-full bg-  bg-gradient-to-r from-[#67dcff] to-[#587dff] text-white py-4 px-6 rounded-xl font-semibold hover:from-black hover:to-gray-900 transition-all flex items-center justify-center gap-2">
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </div>

          <div className={`bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-2xl overflow-hidden border border-gray-100 transition-all ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="p-6 bg-  bg-gradient-to-r from-[#67dcff] to-[#587dff]">
              <h3 className="text-2xl font-bold text-white mb-2">Visit Our Office</h3>
              <p className="text-gray-300 text-sm">Galaxy Diamond Plaza, Sector-4, Greater Noida</p>
            </div>
            <iframe title="Vinay Funeral & cremation service" src="https://maps.google.com/maps?width=100%25&height=600&hl=en&q=Shop%20no.1%20near%20Neo%20Hospital%20Block-D%20Sector-50%20Noida%20Up-201303+(PR%20Deadbody%20And%20FreezerBox%20)&t=p&z=15&ie=UTF8&iwloc=B&output=embed" className="w-full h-[400px] grayscale hover:grayscale-0 transition-all"></iframe>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4  font-serif">Frequently Asked <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#67dcff] to-[#587dff]'>Questions</span></h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">Everything you need to know about our freezer box rental services</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {faqs.map((faq, index) => (
            <div key={index} className={`bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg border border-gray-100 transition-all ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: `${index * 50}ms` }}>
              <button className="w-full p-6 text-left flex justify-between items-start gap-4" onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                <h3 className="font-bold text-lg text-gray-900 flex-1">{faq.question}</h3>
                <ChevronDown className={`w-6 h-6 text-gray-800 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
              </button>
              <div className={`px-6 pb-6text-gray-700 transition-all overflow-hidden ${openFaq === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>{faq.answer}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}