import React, { useState } from 'react';

const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Sample gallery data - in a real app, these would be actual image URLs
  const galleryData = [
    // Cakes
    { id: 1, src: '/images/chocolate-cake.jpg', alt: 'Chocolate Truffle Cake', category: 'cakes' },
    { id: 2, src: '/images/vanilla-cake.jpg', alt: 'Vanilla Buttercream Cake', category: 'cakes' },
    { id: 3, src: '/images/red-velvet-cake.jpg', alt: 'Red Velvet Cake', category: 'cakes' },
    { id: 4, src: '/images/birthday-cake.jpg', alt: 'Custom Birthday Cake', category: 'cakes' },
    { id: 5, src: '/images/wedding-cake.jpg', alt: 'Wedding Cake', category: 'cakes' },
    { id: 6, src: '/images/eggless-cake.jpg', alt: 'Eggless Black Forest Cake', category: 'cakes' },
    
    // Pastries
    { id: 7, src: '/images/croissant.jpg', alt: 'Fresh Croissants', category: 'pastries' },
    { id: 8, src: '/images/eclair.jpg', alt: 'Chocolate Éclairs', category: 'pastries' },
    { id: 9, src: '/images/danish.jpg', alt: 'Fruit Danish', category: 'pastries' },
    { id: 10, src: '/images/tiramisu.jpg', alt: 'Tiramisu Slice', category: 'pastries' },
    { id: 11, src: '/images/pastry-assortment.jpg', alt: 'Pastry Assortment', category: 'pastries' },
    { id: 12, src: '/images/chocolate-pastry.jpg', alt: 'Chocolate Pastry', category: 'pastries' },
    
    // Coffee
    { id: 13, src: '/images/espresso.jpg', alt: 'Espresso Shot', category: 'coffee' },
    { id: 14, src: '/images/cappuccino.jpg', alt: 'Cappuccino', category: 'coffee' },
    { id: 15, src: '/images/latte-art.jpg', alt: 'Latte Art', category: 'coffee' },
    { id: 16, src: '/images/mocha.jpg', alt: 'Mocha Coffee', category: 'coffee' },
    { id: 17, src: '/images/coffee-beans.jpg', alt: 'Premium Coffee Beans', category: 'coffee' },
    { id: 18, src: '/images/coffee-setup.jpg', alt: 'Coffee Setup', category: 'coffee' },
    
    // Ambiance
    { id: 19, src: '/images/bakery-interior.jpg', alt: 'Bakery Interior', category: 'ambiance' },
    { id: 20, src: '/images/cafe-seating.jpg', alt: 'Café Seating Area', category: 'ambiance' },
    { id: 21, src: '/images/baking-process.jpg', alt: 'Baking Process', category: 'ambiance' },
    { id: 22, src: '/images/display-case.jpg', alt: 'Display Case', category: 'ambiance' },
    { id: 23, src: '/images/team-working.jpg', alt: 'Team at Work', category: 'ambiance' },
    { id: 24, src: '/images/bakery-exterior.jpg', alt: 'Bakery Exterior', category: 'ambiance' }
  ];

  const categories = [
    { id: 'all', name: 'All Photos', icon: '📸' },
    { id: 'cakes', name: 'Cakes', icon: '🎂' },
    { id: 'pastries', name: 'Pastries', icon: '🥐' },
    { id: 'coffee', name: 'Coffee', icon: '☕' },
    { id: 'ambiance', name: 'Ambiance', category: '🏪' }
  ];

  const filteredImages = selectedCategory === 'all' 
    ? galleryData 
    : galleryData.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-bakery-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-bakery-600 to-coffee-600 section-padding">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bakery font-bold text-white mb-4">
            Our Gallery
          </h1>
          <p className="text-xl text-bakery-100 max-w-2xl mx-auto">
            Take a visual journey through our delicious creations and warm atmosphere
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-bakery-600 text-white shadow-lg'
                    : 'bg-bakery-100 text-bakery-700 hover:bg-bakery-200'
                }`}
              >
                <span className="text-xl">{category.icon}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((item) => (
              <div key={item.id} className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="aspect-square bg-gradient-to-br from-bakery-200 to-coffee-200 flex items-center justify-center">
                  <div className="text-4xl">{getCategoryIcon(item.category)}</div>
                </div>
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                  <div className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-lg font-semibold mb-2">{item.alt}</h3>
                    <p className="text-sm capitalize">{item.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">😔</div>
              <h3 className="text-2xl font-bakery font-semibold text-bakery-800 mb-2">
                No images found
              </h3>
              <p className="text-coffee-600">
                Try selecting a different category or check back later.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Instagram Section */}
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
            Ready to Taste Our Creations?
          </h2>
          <p className="text-xl text-bakery-100 mb-8 max-w-2xl mx-auto">
            Visit us in person to experience the full Sweet Dreams atmosphere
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
              📞 Call to Order
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

// Helper function to get emoji icons for categories
const getCategoryIcon = (category: string): string => {
  switch (category) {
    case 'cakes': return '🎂';
    case 'pastries': return '🥐';
    case 'coffee': return '☕';
    case 'ambiance': return '🏪';
    default: return '📸';
  }
};

export default GalleryPage;
