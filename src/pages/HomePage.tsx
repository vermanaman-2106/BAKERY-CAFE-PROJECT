import React from 'react';
import { Link } from 'react-router-dom';
import { specialtiesData } from '../data/specialtiesData';
import { testimonialsData } from '../data/testimonialsData';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-bakery-100 to-coffee-100 section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-6xl font-bakery font-bold text-bakery-800 mb-6 leading-tight">
                Freshly Baked Happiness Every Day
              </h1>
              <p className="text-xl text-coffee-700 mb-8 leading-relaxed">
                Indulge in our handcrafted cakes, pastries, and premium coffee. 
                Every bite tells a story of passion and tradition.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a
                  href="tel:+919876543210"
                  className="btn-primary text-center"
                >
                  📞 Call to Order
                </a>
                <a
                  href="https://wa.me/919876543210?text=Hi! I'd like to place an order for..."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-center"
                >
                  💬 Order on WhatsApp
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="text-center">
                  <div className="text-8xl mb-4">🍰</div>
                  <h3 className="text-2xl font-bakery font-bold text-bakery-800 mb-2">
                    Today's Special
                  </h3>
                  <p className="text-coffee-600 mb-4">
                    Chocolate Truffle Cake
                  </p>
                  <p className="text-2xl font-bold text-bakery-600">
                    ₹450 (1/2 kg)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bakery font-bold text-bakery-800 mb-4">
              Why Choose Sweet Dreams?
            </h2>
            <p className="text-xl text-coffee-600 max-w-2xl mx-auto">
              We take pride in delivering the finest quality baked goods with love and care
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specialtiesData.map((specialty) => (
              <div key={specialty.id} className="card p-6 text-center">
                <div className="text-4xl mb-4">{specialty.icon}</div>
                <h3 className="text-xl font-bakery font-semibold text-bakery-800 mb-3">
                  {specialty.title}
                </h3>
                <p className="text-coffee-600 leading-relaxed">
                  {specialty.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Menu Preview */}
      <section className="section-padding bg-bakery-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bakery font-bold text-bakery-800 mb-4">
              Our Delicious Menu
            </h2>
            <p className="text-xl text-coffee-600 max-w-2xl mx-auto">
              Explore our wide selection of cakes, pastries, coffee, and snacks
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="card p-6 text-center hover:scale-105 transition-transform duration-300">
              <div className="text-5xl mb-4">🎂</div>
              <h3 className="text-xl font-bakery font-semibold text-bakery-800 mb-2">Cakes</h3>
              <p className="text-coffee-600 mb-4">Birthday, wedding, and custom cakes</p>
              <Link to="/menu" className="btn-outline w-full">View Cakes</Link>
            </div>
            
            <div className="card p-6 text-center hover:scale-105 transition-transform duration-300">
              <div className="text-5xl mb-4">🥐</div>
              <h3 className="text-xl font-bakery font-semibold text-bakery-800 mb-2">Pastries</h3>
              <p className="text-coffee-600 mb-4">Fresh baked pastries daily</p>
              <Link to="/menu" className="btn-outline w-full">View Pastries</Link>
            </div>
            
            <div className="card p-6 text-center hover:scale-105 transition-transform duration-300">
              <div className="text-5xl mb-4">☕</div>
              <h3 className="text-xl font-bakery font-semibold text-bakery-800 mb-2">Coffee</h3>
              <p className="text-coffee-600 mb-4">Premium coffee and beverages</p>
              <Link to="/menu" className="btn-outline w-full">View Coffee</Link>
            </div>
            
            <div className="card p-6 text-center hover:scale-105 transition-transform duration-300">
              <div className="text-5xl mb-4">🍔</div>
              <h3 className="text-xl font-bakery font-semibold text-bakery-800 mb-2">Snacks</h3>
              <p className="text-coffee-600 mb-4">Delicious sandwiches and snacks</p>
              <Link to="/menu" className="btn-outline w-full">View Snacks</Link>
            </div>
          </div>
          
          <div className="text-center">
            <Link to="/menu" className="btn-primary text-lg px-8 py-4">
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bakery font-bold text-bakery-800 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-coffee-600 max-w-2xl mx-auto">
              Don't just take our word for it - hear from our happy customers
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonialsData.slice(0, 3).map((testimonial) => (
              <div key={testimonial.id} className="card p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">⭐</span>
                  ))}
                </div>
                <p className="text-coffee-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-bakery-800">{testimonial.name}</span>
                  <span className="text-sm text-coffee-500">{testimonial.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bakery font-bold text-bakery-800 mb-6">
            Follow Our Daily Creations
          </h2>
          <p className="text-xl text-coffee-600 max-w-2xl mx-auto mb-8">
            Get inspired by our latest cakes, pastries, and coffee art on Instagram
          </p>
          <div className="bg-gradient-to-r from-pink-400 via-purple-500 to-orange-400 p-8 rounded-2xl text-white">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-2xl font-bakery font-bold mb-4">
              @SweetDreamsBakery
            </h3>
            <p className="mb-6">
              Follow us for behind-the-scenes content, new menu items, and daily inspiration
            </p>
            <a
              href="#"
              className="bg-white text-purple-600 hover:bg-purple-50 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg inline-block"
            >
              Follow on Instagram
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-bakery-600 to-coffee-600">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bakery font-bold text-white mb-6">
            Ready to Order?
          </h2>
          <p className="text-xl text-bakery-100 mb-8 max-w-2xl mx-auto">
            Call us now or message us on WhatsApp for quick ordering and delivery
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919876543210"
              className="bg-white text-bakery-600 hover:bg-bakery-50 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              📞 Call Now
            </a>
            <a
              href="https://wa.me/919876543210?text=Hi! I'd like to place an order for..."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              💬 WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
