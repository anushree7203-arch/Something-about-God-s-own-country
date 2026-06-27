import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, Compass, Instagram, Twitter, Youtube, ArrowUp } from "lucide-react";

export default function Footer() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      // Reset success state after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  const quickLinks = [
    { name: "About Kerala", id: "about" },
    { name: "14 Districts", id: "districts" },
    { name: "Destinations", id: "places" },
    { name: "Cultural Arts", id: "culture" },
    { name: "Festivals", id: "festivals" },
    { name: "Traditional Food", id: "food" },
    { name: "Visual Gallery", id: "gallery" },
    { name: "Facts & Stats", id: "facts" },
  ];

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer id="footer" className="bg-[#1F2E26] text-gray-300 pt-20 pb-8 transition-colors duration-500 overflow-hidden relative border-t border-emerald-950">
      {/* Visual background leaf design or watermark */}
      <div className="absolute -bottom-10 -right-10 text-emerald-950/20 pointer-events-none select-none">
        <Compass className="w-80 h-80" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Column 1: Info, Links & Contacts (6 columns) */}
          <div className="lg:col-span-6 space-y-10">
            {/* Logo */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Compass className="w-8 h-8 text-gold-accent" />
                <span className="font-display font-bold text-2xl tracking-tight text-white">
                  Kerala Portfolio
                </span>
              </div>
              <p className="font-sans text-xs sm:text-sm text-gray-400 max-w-md leading-relaxed">
                A premium digital invitation to the southern tropical gardens of India. Discover, plan, and experience the cultural depth and scenic calm of "God's Own Country."
              </p>
            </div>

            {/* Quick Links Column Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-sans font-bold text-xs text-white uppercase tracking-widest mb-4 border-l-2 border-gold-accent pl-2.5">
                  Navigation
                </h4>
                <ul className="space-y-2.5 text-xs sm:text-sm">
                  {quickLinks.slice(0, 4).map((link) => (
                    <li key={link.id}>
                      <button
                        onClick={() => handleScrollTo(link.id)}
                        className="hover:text-gold-accent transition-colors text-left focus:outline-none"
                      >
                        {link.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-sans font-bold text-xs text-white uppercase tracking-widest mb-4 border-l-2 border-[#1E90FF] pl-2.5">
                  Explore More
                </h4>
                <ul className="space-y-2.5 text-xs sm:text-sm">
                  {quickLinks.slice(4).map((link) => (
                    <li key={link.id}>
                      <button
                        onClick={() => handleScrollTo(link.id)}
                        className="hover:text-gold-accent transition-colors text-left focus:outline-none"
                      >
                        {link.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tourist Office Contact info */}
            <div className="space-y-3.5 pt-4">
              <h4 className="font-sans font-bold text-xs text-white uppercase tracking-widest mb-3">
                Government Tourism Desk
              </h4>
              <div className="flex items-start gap-3 text-xs text-gray-400">
                <MapPin className="w-4 h-4 text-gold-accent shrink-0 mt-0.5" />
                <span>Park View, Opp. Museum Gardens, Thiruvananthapuram, Kerala, India - 695033</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-400">
                <Phone className="w-4 h-4 text-[#1E90FF] shrink-0" />
                <span>+91 471 2321132</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-400">
                <Mail className="w-4 h-4 text-[#2E8B57] shrink-0" />
                <span>info@keralatourism.org</span>
              </div>
            </div>
          </div>

          {/* Column 2: Travel Inquiry Form (6 columns) */}
          <div className="lg:col-span-6 bg-[#16231C] p-6 sm:p-8 rounded-3xl border border-emerald-900 shadow-xl">
            <h4 className="font-display font-semibold text-lg sm:text-xl text-white tracking-tight mb-2">
              Plan Your Dream Escape
            </h4>
            <p className="font-sans text-xs text-gray-400 mb-6 leading-relaxed">
              Have questions about hotel stays, houseboat rentals, ayurveda bookings, or general travel routes? Drop your details and our desk will coordinate.
            </p>

            {isSubmitted ? (
              <div className="bg-emerald-950/40 border border-emerald-500/30 p-6 rounded-2xl text-center space-y-3">
                <CheckCircle className="w-10 h-10 text-emerald-400 mx-auto animate-bounce" />
                <h5 className="font-sans font-bold text-sm text-white">Inquiry Received Successfully!</h5>
                <p className="font-sans text-xs text-gray-400">
                  Thank you for reaching out. A certified Kerala Tourism counselor will review your request and get in touch via email shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="form-name" className="text-[10px] font-mono uppercase font-bold text-gray-400 tracking-wider">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="form-name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 bg-[#1F2E26] rounded-xl border border-emerald-900 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-gold-accent"
                      placeholder="e.g. John Doe"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="form-email" className="text-[10px] font-mono uppercase font-bold text-gray-400 tracking-wider">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="form-email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 bg-[#1F2E26] rounded-xl border border-emerald-900 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-gold-accent"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="form-subject" className="text-[10px] font-mono uppercase font-bold text-gray-400 tracking-wider">
                    Subject / Preferred Destination
                  </label>
                  <input
                    type="text"
                    id="form-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 bg-[#1F2E26] rounded-xl border border-emerald-900 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-gold-accent"
                    placeholder="e.g. 5-Day Houseboat & Spice Hills Tour"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="form-message" className="text-[10px] font-mono uppercase font-bold text-gray-400 tracking-wider">
                    Inquiry Details *
                  </label>
                  <textarea
                    id="form-message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[#1F2E26] rounded-xl border border-emerald-900 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-gold-accent resize-none"
                    placeholder="Tell us about your tentative dates, passenger counts, or specific questions..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-4 rounded-xl bg-gold-accent hover:bg-[#c29e2f] disabled:bg-gray-700 text-gray-900 font-sans font-bold text-xs sm:text-sm tracking-widest uppercase shadow-md transition-all duration-300 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-accent"
                >
                  {isSubmitting ? "Submitting Inquiry..." : "Submit Trip Inquiry"}
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Divider and bottom row */}
        <div className="mt-16 pt-8 border-t border-emerald-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2026 Kerala Department of Tourism. All rights reserved. Developed for portfolios.</p>
          
          {/* Socials */}
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Instagram profile"
              className="p-2 rounded-full bg-[#16231C] text-gray-400 hover:text-gold-accent transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Twitter profile"
              className="p-2 rounded-full bg-[#16231C] text-gray-400 hover:text-gold-accent transition-colors"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="YouTube channel"
              className="p-2 rounded-full bg-[#16231C] text-gray-400 hover:text-gold-accent transition-colors"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
