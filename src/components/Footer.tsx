import React from 'react';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHandHoldingHeart, faHeart, faArrowUp, faTimes } from '@fortawesome/free-solid-svg-icons';
import { faFacebookF, faTwitter, faInstagram, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';

const Footer: React.FC = () => {
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Show success alert
    setShowSuccessAlert(true);
    // Auto-hide after 5 seconds
    setTimeout(() => setShowSuccessAlert(false), 5000);
    // Reset form
    const form = e.target as HTMLFormElement;
    form.reset();
  };

  const footerLinks = {
    'About Us': ['Our Mission', 'Our Team', 'Annual Reports', 'Impact Stories'],
    'Programs': ['Education', 'Healthcare', 'Emergency Relief', 'Water & Sanitation'],
    'Get Involved': ['Donate', 'Volunteer', 'Fundraise', 'Partner with Us'],
    'Resources': ['News', 'Blog', 'Press Kit', 'Contact']
  };

  const socialLinks = [
    { icon: faFacebookF, url: '#', color: 'hover:text-blue-600' },
    { icon: faTwitter, url: '#', color: 'hover:text-blue-400' },
    { icon: faInstagram, url: '#', color: 'hover:text-pink-600' },
    { icon: faLinkedinIn, url: '#', color: 'hover:text-blue-700' }
  ];

  return (
    <footer className="bg-gray-900 text-white relative">
      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute -top-6 right-8 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center hover:shadow-xl transition-all duration-300 transform hover:scale-110"
      >
        <FontAwesomeIcon icon={faArrowUp} className="text-white" />
      </button>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                <FontAwesomeIcon icon={faHandHoldingHeart} className="text-white text-lg" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold">Al Qudrat Foundation</h3>
            </div>
            <p className="text-sm sm:text-base text-gray-300 mb-6 leading-relaxed">
              A UK-based Islamic charity committed to serving humanity through sustainable development, 
              emergency relief, and community empowerment programs across 25+ countries worldwide.
            </p>
            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className={`w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-300 transition-all duration-300 ${social.color} hover:bg-gray-700 transform hover:scale-110`}
                >
                  <FontAwesomeIcon icon={social.icon} />
                </a>
              ))}
            </div>
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-xs sm:text-sm text-gray-300 mb-2">Registered Charity No: 1234567</p>
              <p className="text-xs sm:text-sm text-gray-300">100% of your donation goes directly to our programs</p>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="min-w-0">
              <h4 className="font-semibold text-base sm:text-lg mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-sm text-gray-300 hover:text-white transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 items-center">
            <div>
              <h4 className="font-semibold text-base sm:text-lg mb-2">Stay Updated</h4>
              <p className="text-sm sm:text-base text-gray-300">Get the latest news and updates from our humanitarian work around the world.</p>
            </div>
            <form action="https://submit-form.com/lform_v1_IdOre2D3DVJQaNbpK1ymB2S0" method="POST" onSubmit={handleNewsletterSubmit} className="flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
                />
                <input
                  type="number"
                  name="phone"
                  placeholder="Phone number"
                  className="flex-1 px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
                />
              </div>
              <textarea
                name="message"
                placeholder="Your message (optional)"
                rows={3}
                className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base resize-none"
              ></textarea>
              <button type="submit" className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 rounded-lg hover:shadow-lg transition-all duration-300 text-sm sm:text-base font-medium transform hover:scale-105">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-xs sm:text-sm mb-4 md:mb-0 text-center md:text-left">
            © 2024 Al Qudrat Foundation. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center md:justify-end space-x-4 sm:space-x-6 text-xs sm:text-sm">
            <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 mb-2 sm:mb-0">Privacy Policy</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 mb-2 sm:mb-0">Terms of Service</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 mb-2 sm:mb-0">Cookie Policy</a>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-full -translate-x-16 -translate-y-16"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-blue-600/5 to-purple-600/5 rounded-full translate-x-20 translate-y-20"></div>

      {/* Success Alert */}
      {showSuccessAlert && (
        <div className="fixed top-24 right-4 z-50 animate__animated animate__fadeInRight">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-4 rounded-2xl shadow-2xl max-w-sm">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <FontAwesomeIcon icon={faHeart} className="text-white text-sm" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Subscribed Successfully!</h4>
                <p className="text-sm opacity-90">Thank you for joining our newsletter. Stay tuned for updates!</p>
              </div>
              <button
                onClick={() => setShowSuccessAlert(false)}
                className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-1 transition-colors duration-200"
              >
                <FontAwesomeIcon icon={faTimes} className="text-sm" />
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;