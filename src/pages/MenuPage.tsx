import React, { useState } from 'react';
import { menuData } from '../data/menuData';
import { MenuItem } from '../types';
import OrderForm from '../components/OrderForm';

const MenuPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showOrderForm, setShowOrderForm] = useState(false);

  const categories = [
    { id: 'all', name: 'All Items', icon: '🍽️' },
    { id: 'cakes', name: 'Cakes', icon: '🎂' },
    { id: 'pastries', name: 'Pastries', icon: '🥐' },
    { id: 'coffee', name: 'Coffee', icon: '☕' },
    { id: 'snacks', name: 'Snacks', icon: '🍔' }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? menuData 
    : menuData.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-bakery-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-bakery-600 to-coffee-600 section-padding">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bakery font-bold text-white mb-4">
            Our Delicious Menu
          </h1>
          <p className="text-xl text-bakery-100 max-w-2xl mx-auto">
            Explore our wide selection of freshly baked goods, premium coffee, and delicious snacks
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

          {/* Menu Items Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div key={item.id} className="card overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-bakery-200 to-coffee-200 flex items-center justify-center">
                  <div className="text-6xl">{getItemIcon(item.category)}</div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bakery font-semibold text-bakery-800">
                      {item.name}
                    </h3>
                    <span className="text-lg font-bold text-bakery-600">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-coffee-600 mb-4 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      item.isAvailable 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {item.isAvailable ? 'Available' : 'Out of Stock'}
                    </span>
                    <button
                      onClick={() => setShowOrderForm(true)}
                      disabled={!item.isAvailable}
                      className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                        item.isAvailable
                          ? 'bg-bakery-600 hover:bg-bakery-700 text-white transform hover:scale-105'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">😔</div>
              <h3 className="text-2xl font-bakery font-semibold text-bakery-800 mb-2">
                No items found
              </h3>
              <p className="text-coffee-600">
                Try selecting a different category or check back later.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Order Form Modal */}
      {showOrderForm && (
        <OrderForm 
          onClose={() => setShowOrderForm(false)}
          selectedItem={filteredItems.find(item => item.isAvailable)?.name || ''}
        />
      )}

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-bakery-600 to-coffee-600">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bakery font-bold text-white mb-6">
            Can't Decide?
          </h2>
          <p className="text-xl text-bakery-100 mb-8 max-w-2xl mx-auto">
            Call us directly and our friendly staff will help you choose the perfect items
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919876543210"
              className="bg-white text-bakery-600 hover:bg-bakery-50 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              📞 Call to Order
            </a>
            <a
              href="https://wa.me/919876543210?text=Hi! I'd like to place an order for..."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              💬 WhatsApp Order
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

// Helper function to get emoji icons for categories
const getItemIcon = (category: string): string => {
  switch (category) {
    case 'cakes': return '🎂';
    case 'pastries': return '🥐';
    case 'coffee': return '☕';
    case 'snacks': return '🍔';
    default: return '🍽️';
  }
};

export default MenuPage;
