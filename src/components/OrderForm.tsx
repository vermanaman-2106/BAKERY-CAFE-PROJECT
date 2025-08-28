import React, { useState } from 'react';
import { OrderForm as OrderFormType } from '../types';

interface OrderFormProps {
  onClose: () => void;
  selectedItem?: string;
}

const OrderForm: React.FC<OrderFormProps> = ({ onClose, selectedItem }) => {
  const [formData, setFormData] = useState<OrderFormType>({
    name: '',
    phone: '',
    item: selectedItem || '',
    quantity: '',
    pickupTime: '',
    deliveryType: 'pickup',
    specialInstructions: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitted(true);
    setIsSubmitting(false);
    
    // Auto-close after 3 seconds
    setTimeout(() => {
      onClose();
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">✅</div>
          <h3 className="text-2xl font-bakery font-bold text-bakery-800 mb-4">
            Thank You!
          </h3>
          <p className="text-coffee-600 mb-6">
            We will call you shortly to confirm your order and discuss pickup/delivery details.
          </p>
          <div className="text-sm text-coffee-500">
            <p>Order Details:</p>
            <p className="font-semibold">{formData.item} - {formData.quantity}</p>
            <p>{formData.deliveryType === 'pickup' ? 'Pickup' : 'Delivery'} at {formData.pickupTime}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bakery font-bold text-bakery-800">
            Place Your Order
          </h3>
          <button
            onClick={onClose}
            className="text-coffee-500 hover:text-coffee-700 text-2xl font-bold"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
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

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-coffee-700 mb-2">
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-coffee-300 rounded-lg focus:ring-2 focus:ring-bakery-500 focus:border-transparent transition-colors"
              placeholder="Enter your phone number"
            />
          </div>

          {/* Item */}
          <div>
            <label htmlFor="item" className="block text-sm font-medium text-coffee-700 mb-2">
              Item to Order *
            </label>
            <input
              type="text"
              id="item"
              name="item"
              value={formData.item}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-coffee-300 rounded-lg focus:ring-2 focus:ring-bakery-500 focus:border-transparent transition-colors"
              placeholder="What would you like to order?"
            />
          </div>

          {/* Quantity/Weight */}
          <div>
            <label htmlFor="quantity" className="block text-sm font-medium text-coffee-700 mb-2">
              Quantity/Weight *
            </label>
            <input
              type="text"
              id="quantity"
              name="quantity"
              value={formData.quantity}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-coffee-300 rounded-lg focus:ring-2 focus:ring-bakery-500 focus:border-transparent transition-colors"
              placeholder="e.g., 2 pieces, 1 kg, 1/2 kg"
            />
          </div>

          {/* Pickup/Delivery Time */}
          <div>
            <label htmlFor="pickupTime" className="block text-sm font-medium text-coffee-700 mb-2">
              Pickup/Delivery Time *
            </label>
            <input
              type="text"
              id="pickupTime"
              name="pickupTime"
              value={formData.pickupTime}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-coffee-300 rounded-lg focus:ring-2 focus:ring-bakery-500 focus:border-transparent transition-colors"
              placeholder="e.g., Today 6 PM, Tomorrow 10 AM"
            />
          </div>

          {/* Delivery Type */}
          <div>
            <label htmlFor="deliveryType" className="block text-sm font-medium text-coffee-700 mb-2">
              Delivery Type *
            </label>
            <select
              id="deliveryType"
              name="deliveryType"
              value={formData.deliveryType}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-coffee-300 rounded-lg focus:ring-2 focus:ring-bakery-500 focus:border-transparent transition-colors"
            >
              <option value="pickup">Pickup from Bakery</option>
              <option value="delivery">Home Delivery</option>
            </select>
          </div>

          {/* Special Instructions */}
          <div>
            <label htmlFor="specialInstructions" className="block text-sm font-medium text-coffee-700 mb-2">
              Special Instructions
            </label>
            <textarea
              id="specialInstructions"
              name="specialInstructions"
              value={formData.specialInstructions}
              onChange={handleInputChange}
              rows={3}
              className="w-full px-4 py-3 border border-coffee-300 rounded-lg focus:ring-2 focus:ring-bakery-500 focus:border-transparent transition-colors"
              placeholder="Any special requests or dietary requirements?"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-all duration-300 ${
              isSubmitting
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-bakery-600 hover:bg-bakery-700 transform hover:scale-105'
            }`}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Order'}
          </button>

          {/* Note */}
          <p className="text-sm text-coffee-500 text-center">
            * Orders are confirmed only after a phone call from our team
          </p>
        </form>
      </div>
    </div>
  );
};

export default OrderForm;
