import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-coffee-900 text-white">
      <div className="container-custom py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="text-3xl">🍰</div>
              <div>
                <h3 className="text-2xl font-bakery font-bold text-bakery-300">
                  Sweet Dreams
                </h3>
                <p className="text-coffee-300">Bakery & Café</p>
              </div>
            </div>
            <p className="text-coffee-300 mb-6 leading-relaxed">
              Creating moments of joy through the art of baking since 2010. 
              Every cake, pastry, and cup of coffee is made with love and care.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-coffee-800 hover:bg-coffee-700 text-white p-3 rounded-full transition-colors duration-300"
                title="Facebook"
              >
                📘
              </a>
              <a
                href="#"
                className="bg-coffee-800 hover:bg-coffee-700 text-white p-3 rounded-full transition-colors duration-300"
                title="Instagram"
              >
                📷
              </a>
              <a
                href="#"
                className="bg-coffee-800 hover:bg-coffee-700 text-white p-3 rounded-full transition-colors duration-300"
                title="Twitter"
              >
                🐦
              </a>
              <a
                href="#"
                className="bg-coffee-800 hover:bg-coffee-700 text-white p-3 rounded-full transition-colors duration-300"
                title="YouTube"
              >
                📺
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-bakery-300 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-coffee-300 hover:text-bakery-300 transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="text-coffee-300 hover:text-bakery-300 transition-colors duration-300">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-coffee-300 hover:text-bakery-300 transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-coffee-300 hover:text-bakery-300 transition-colors duration-300">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-coffee-300 hover:text-bakery-300 transition-colors duration-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-bakery-300 mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <span className="text-coffee-400">📍</span>
                <span className="text-coffee-300 text-sm">
                  123 Sweet Street<br />
                  Mumbai, Maharashtra 400001
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-coffee-400">📞</span>
                <a
                  href="tel:+919876543210"
                  className="text-coffee-300 hover:text-bakery-300 transition-colors duration-300"
                >
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-coffee-400">📧</span>
                <a
                  href="mailto:hello@sweetdreams.com"
                  className="text-coffee-300 hover:text-bakery-300 transition-colors duration-300"
                >
                  hello@sweetdreams.com
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-coffee-400">🕒</span>
                <span className="text-coffee-300 text-sm">
                  Mon-Sun: 7AM-9PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 pt-8 border-t border-coffee-800">
          <div className="text-center">
            <h4 className="text-lg font-semibold text-bakery-300 mb-4">
              Subscribe to Our Newsletter
            </h4>
            <p className="text-coffee-300 mb-6">
              Get updates on new menu items, special offers, and baking tips
            </p>
            <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg bg-coffee-800 border border-coffee-700 text-white placeholder-coffee-400 focus:ring-2 focus:ring-bakery-500 focus:outline-none"
              />
              <button className="bg-bakery-600 hover:bg-bakery-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-coffee-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-coffee-400 text-sm">
              © {currentYear} Sweet Dreams Bakery & Café. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-coffee-400 hover:text-bakery-300 transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-coffee-400 hover:text-bakery-300 transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-coffee-400 hover:text-bakery-300 transition-colors duration-300">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
