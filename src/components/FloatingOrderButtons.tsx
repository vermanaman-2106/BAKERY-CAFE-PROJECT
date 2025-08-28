import React from 'react';

const FloatingOrderButtons: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3">
      {/* Call to Order Button */}
      <a
        href="tel:+919876543210"
        className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 flex items-center space-x-2"
        title="Call to Order"
      >
        <span className="text-xl">📞</span>
        <span className="hidden sm:block font-semibold">Call to Order</span>
      </a>

      {/* WhatsApp Order Button */}
      <a
        href="https://wa.me/919876543210?text=Hi! I'd like to place an order for..."
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 flex items-center space-x-2"
        title="Order on WhatsApp"
      >
        <span className="text-xl">💬</span>
        <span className="hidden sm:block font-semibold">WhatsApp Order</span>
      </a>
    </div>
  );
};

export default FloatingOrderButtons;

