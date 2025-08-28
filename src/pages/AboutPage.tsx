import React from 'react';
import { specialtiesData } from '../data/specialtiesData';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-bakery-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-bakery-600 to-coffee-600 section-padding">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bakery font-bold text-white mb-4">
            Our Story
          </h1>
          <p className="text-xl text-bakery-100 max-w-2xl mx-auto">
            From humble beginnings to becoming the heart of our community's sweet moments
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bakery font-bold text-bakery-800 mb-6">
                The Sweet Dreams Journey
              </h2>
              <div className="space-y-4 text-coffee-700 leading-relaxed">
                <p>
                  Sweet Dreams Bakery & Café was born from a simple dream - to create moments of joy 
                  through the art of baking. What started as a small home kitchen in 2010 has grown 
                  into a beloved community gathering place.
                </p>
                <p>
                  Our founder, Chef Priya, learned the secrets of perfect baking from her grandmother, 
                  who would wake up at 4 AM every morning to prepare fresh bread for the family. 
                  This tradition of early morning baking continues today, ensuring every customer 
                  receives the freshest possible products.
                </p>
                <p>
                  Over the years, we've expanded our menu to include not just traditional Indian sweets, 
                  but also international pastries, premium coffee, and custom celebration cakes. 
                  Every recipe has been perfected through countless trials and customer feedback.
                </p>
                <p>
                  Today, Sweet Dreams serves over 500 happy customers daily, and we're proud to be 
                  part of countless birthdays, weddings, and special celebrations in our community.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-bakery-200 to-coffee-200 rounded-2xl p-8 text-center">
                <div className="text-8xl mb-4">👩‍🍳</div>
                <h3 className="text-2xl font-bakery font-bold text-bakery-800 mb-2">
                  Chef Priya's Promise
                </h3>
                <p className="text-coffee-600 italic">
                  "Every cake, every pastry, every cup of coffee is made with the same love and care 
                  that my grandmother taught me. That's the Sweet Dreams difference."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="section-padding bg-bakery-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bakery font-bold text-bakery-800 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-coffee-600 max-w-2xl mx-auto">
              The principles that guide everything we do at Sweet Dreams
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card p-6 text-center">
              <div className="text-4xl mb-4">❤️</div>
              <h3 className="text-xl font-bakery font-semibold text-bakery-800 mb-3">
                Love & Care
              </h3>
              <p className="text-coffee-600 leading-relaxed">
                Every product is crafted with genuine love and attention to detail, 
                just like we would make for our own family.
              </p>
            </div>
            
            <div className="card p-6 text-center">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-xl font-bakery font-semibold text-bakery-800 mb-3">
                Quality Ingredients
              </h3>
              <p className="text-coffee-600 leading-relaxed">
                We source only the finest, freshest ingredients and never compromise 
                on quality, even if it means higher costs.
              </p>
            </div>
            
            <div className="card p-6 text-center">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-bakery font-semibold text-bakery-800 mb-3">
                Community First
              </h3>
              <p className="text-coffee-600 leading-relaxed">
                We're not just a bakery - we're part of the community, supporting 
                local events and creating spaces for people to connect.
              </p>
            </div>
            
            <div className="card p-6 text-center">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-bakery font-semibold text-bakery-800 mb-3">
                Creativity
              </h3>
              <p className="text-coffee-600 leading-relaxed">
                We constantly innovate and experiment with new flavors, designs, 
                and techniques to surprise and delight our customers.
              </p>
            </div>
            
            <div className="card p-6 text-center">
              <div className="text-4xl mb-4">⏰</div>
              <h3 className="text-xl font-bakery font-semibold text-bakery-800 mb-3">
                Freshness
              </h3>
              <p className="text-coffee-600 leading-relaxed">
                Our commitment to freshness means early morning baking sessions 
                and never selling day-old products.
              </p>
            </div>
            
            <div className="card p-6 text-center">
              <div className="text-4xl mb-4">🌟</div>
              <h3 className="text-xl font-bakery font-semibold text-bakery-800 mb-3">
                Excellence
              </h3>
              <p className="text-coffee-600 leading-relaxed">
                We strive for excellence in every aspect - from customer service 
                to product presentation to taste and quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bakery font-bold text-bakery-800 mb-4">
              What Makes Us Special
            </h2>
            <p className="text-xl text-coffee-600 max-w-2xl mx-auto">
              Discover the unique features that set Sweet Dreams apart from the rest
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specialtiesData.map((specialty) => (
              <div key={specialty.id} className="card p-6 text-center hover:scale-105 transition-transform duration-300">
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

      {/* Team Section */}
      <section className="section-padding bg-bakery-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bakery font-bold text-bakery-800 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-coffee-600 max-w-2xl mx-auto">
              The passionate bakers and baristas who make Sweet Dreams come true
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card p-6 text-center">
              <div className="text-6xl mb-4">👩‍🍳</div>
              <h3 className="text-xl font-bakery font-semibold text-bakery-800 mb-2">
                Chef Priya
              </h3>
              <p className="text-coffee-600 mb-3">Head Baker & Founder</p>
              <p className="text-sm text-coffee-500">
                15+ years of baking experience. Specializes in custom cakes and traditional Indian sweets.
              </p>
            </div>
            
            <div className="card p-6 text-center">
              <div className="text-6xl mb-4">👨‍🍳</div>
              <h3 className="text-xl font-bakery font-semibold text-bakery-800 mb-2">
                Chef Rahul
              </h3>
              <p className="text-coffee-600 mb-3">Pastry Specialist</p>
              <p className="text-sm text-coffee-500">
                Trained in French pastry techniques. Creates our signature croissants and éclairs.
              </p>
            </div>
            
            <div className="card p-6 text-center">
              <div className="text-6xl mb-4">👩‍💼</div>
              <h3 className="text-xl font-bakery font-semibold text-bakery-800 mb-2">
                Anjali
              </h3>
              <p className="text-coffee-600 mb-3">Coffee Master</p>
              <p className="text-sm text-coffee-500">
                Certified barista with expertise in coffee roasting and brewing techniques.
              </p>
            </div>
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
            Experience the Sweet Dreams Difference
          </h2>
          <p className="text-xl text-bakery-100 mb-8 max-w-2xl mx-auto">
            Visit us today and taste the love, care, and tradition in every bite
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-bakery-600 hover:bg-bakery-50 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Visit Us
            </a>
            <a
              href="tel:+919876543210"
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              📞 Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
