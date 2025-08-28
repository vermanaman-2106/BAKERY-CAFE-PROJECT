import React, { useState } from 'react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // In a real app, you would send this data to your backend
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-bakery-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-bakery-600 to-coffee-600 section-padding">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bakery font-bold text-white mb-4">
            Get in Touch
          </h1>
          <p className="text-xl text-bakery-100 max-w-2xl mx-auto">
            Visit us, call us, or send us a message. We'd love to hear from you!
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Details */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bakery font-bold text-bakery-800 mb-8">
                Contact Information
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="text-2xl">📍</div>
                  <div>
                    <h3 className="text-lg font-semibold text-bakery-800 mb-1">Address</h3>
                    <p className="text-coffee-600">
                      123 Sweet Street<br />
                      Bakery Lane, Foodie District<br />
                      Mumbai, Maharashtra 400001<br />
                      India
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="text-2xl">📞</div>
                  <div>
                    <h3 className="text-lg font-semibold text-bakery-800 mb-1">Phone</h3>
                    <p className="text-coffee-600">
                      <a href="tel:+919876543210" className="hover:text-bakery-600 transition-colors">
                        +91 98765 43210
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="text-2xl">📧</div>
                  <div>
                    <h3 className="text-lg font-semibold text-bakery-800 mb-1">Email</h3>
                    <p className="text-coffee-600">
                      <a href="mailto:hello@sweetdreams.com" className="hover:text-bakery-600 transition-colors">
                        hello@sweetdreams.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="text-2xl">🕒</div>
                  <div>
                    <h3 className="text-lg font-semibold text-bakery-800 mb-1">Opening Hours</h3>
                    <div className="text-coffee-600 space-y-1">
                      <p><span className="font-medium">Monday - Friday:</span> 7:00 AM - 9:00 PM</p>
                      <p><span className="font-medium">Saturday:</span> 7:00 AM - 10:00 PM</p>
                      <p><span className="font-medium">Sunday:</span> 8:00 AM - 8:00 PM</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="text-2xl">🚚</div>
                  <div>
                    <h3 className="text-lg font-semibold text-bakery-800 mb-1">Delivery</h3>
                    <p className="text-coffee-600">
                      Free delivery within 5km radius<br />
                      Delivery charges apply beyond 5km<br />
                      Minimum order: ₹200
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Contact Buttons */}
              <div className="mt-8 space-y-4">
                <a
                  href="tel:+919876543210"
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                >
                  <span>📞</span>
                  <span>Call Now</span>
                </a>
                
                <a
                  href="https://wa.me/919876543210?text=Hi! I'd like to place an order for..."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                >
                  <span>💬</span>
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bakery font-bold text-bakery-800 mb-8">
                Send us a Message
              </h2>
              
              {isSubmitted ? (
                <div className="bg-green-100 border border-green-400 text-green-700 px-6 py-8 rounded-lg text-center">
                  <div className="text-4xl mb-4">✅</div>
                  <h3 className="text-xl font-semibold mb-2">Message Sent!</h3>
                  <p>Thank you for your message. We'll get back to you soon!</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-coffee-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-coffee-300 rounded-lg focus:ring-2 focus:ring-bakery-500 focus:border-transparent transition-colors"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-coffee-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-coffee-300 rounded-lg focus:ring-2 focus:ring-bakery-500 focus:border-transparent transition-colors"
                      placeholder="Enter your email address"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-coffee-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-coffee-300 rounded-lg focus:ring-2 focus:ring-bakery-500 focus:border-transparent transition-colors"
                      placeholder="Enter your phone number (optional)"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-coffee-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-coffee-300 rounded-lg focus:ring-2 focus:ring-bakery-500 focus:border-transparent transition-colors"
                      placeholder="Tell us what you'd like to know..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-bakery-600 hover:bg-bakery-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="section-padding bg-bakery-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bakery font-bold text-bakery-800 mb-4">
              Find Us
            </h2>
            <p className="text-xl text-coffee-600 max-w-2xl mx-auto">
              Located in the heart of the city, easy to find and accessible
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="h-96 bg-gradient-to-br from-bakery-200 to-coffee-200 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🗺️</div>
                <h3 className="text-2xl font-bakery font-bold text-bakery-800 mb-2">
                  Google Maps
                </h3>
                <p className="text-coffee-600 mb-4">
                  Interactive map showing our exact location
                </p>
                <p className="text-sm text-coffee-500">
                  In a real implementation, this would embed an actual Google Maps iframe
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="section-padding bg-gradient-to-r from-bakery-600 to-coffee-600">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bakery font-bold text-white mb-6">
            Stay Updated
          </h2>
          <p className="text-xl text-bakery-100 max-w-2xl mx-auto mb-8">
            Subscribe to our newsletter for special offers, new menu items, and baking tips
          </p>
          
          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg focus:ring-2 focus:ring-white focus:outline-none text-coffee-800"
              />
              <button className="bg-white text-bakery-600 hover:bg-bakery-50 font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                Subscribe
              </button>
            </div>
            <p className="text-sm text-bakery-200 mt-3">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
