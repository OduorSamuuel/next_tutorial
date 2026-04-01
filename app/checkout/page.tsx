"use client"; 
import React, { useState } from 'react';
import { Check } from 'lucide-react';

const Checkout = () => {
  const [paymentMethod, setPaymentMethod] = useState('check');
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Progress Steps */}
      <div className="border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-center justify-center">
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-white text-sm font-medium">
                <Check className="w-4 h-4" />
              </div>
              <div className="ml-2">
                <p className="text-sm text-gray-900">Shopping Cart</p>
              </div>
            </div>
            
            <div className="w-32 h-px bg-gray-800 mx-4"></div>
            
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-white text-sm font-medium">
                2
              </div>
              <div className="ml-2">
                <p className="text-sm text-gray-900">Shipping and Checkout</p>
              </div>
            </div>
            
            <div className="w-32 h-px bg-gray-300 mx-4"></div>
            
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 text-sm font-medium">
                3
              </div>
              <div className="ml-2">
                <p className="text-sm text-gray-500">Confirmation</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Login Banner */}
      <div className="bg-blue-500">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <p className="text-white text-sm text-center">
            Returning customer?{' '}
            <a href="#" className="underline hover:no-underline">
              Click here to login
            </a>
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Form */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Billing details
            </h2>

            <form className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    First name <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    Last name <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">
                  Company name (optional)
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">
                  Country / Region <span className="text-red-600">*</span>
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white">
                  <option>United States (US)</option>
                  <option>Canada</option>
                  <option>United Kingdom</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">
                  Street address <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  placeholder="House number and street name"
                  className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 mb-3"
                />
                <input
                  type="text"
                  placeholder="Apartment, suite, unit, etc. (optional)"
                  className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">
                  Town / City <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">
                  State <span className="text-red-600">*</span>
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white">
                  <option>New York</option>
                  <option>California</option>
                  <option>Texas</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">
                  ZIP Code <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">
                  Phone <span className="text-red-600">*</span>
                </label>
                <input
                  type="tel"
                  className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">
                  Email address <span className="text-red-600">*</span>
                </label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </form>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Your order
              </h2>

              {/* Product */}
              <div className="flex items-start gap-4 pb-4 mb-4 border-b border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop"
                  alt="Product"
                  className="w-16 h-16 object-cover"
                />
                <div className="flex-1">
                  <p className="text-sm text-gray-900 mb-1">
                    Premium T-shirt - Navy, M × 1
                  </p>
                  <p className="text-sm font-medium text-gray-900">$25.00</p>
                </div>
              </div>

              {/* Order Summary */}
              <div className="space-y-3 pb-4 mb-4 border-b border-gray-200">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-700">Subtotal</span>
                  <span className="text-gray-900">$25.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-700">Shipping</span>
                  <div className="text-right">
                    <div className="text-gray-900">
                      <span className="text-orange-500 mr-1">⚫</span>
                      Flat rate: <span className="font-medium">$4.99</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pb-4 mb-4 border-b border-gray-200">
                <span className="text-base font-semibold text-gray-900">Total</span>
                <span className="text-base font-semibold text-gray-900">$29.99</span>
              </div>

              {/* Payment Methods */}
              <div className="space-y-3 mb-4">
                <div className="flex items-start gap-2">
                  <input
                    type="radio"
                    id="bank"
                    name="payment"
                    checked={paymentMethod === 'bank'}
                    onChange={() => setPaymentMethod('bank')}
                    className="mt-1"
                  />
                  <label htmlFor="bank" className="text-sm text-gray-900">
                    Direct bank transfer
                  </label>
                </div>

                <div className="flex items-start gap-2">
                  <input
                    type="radio"
                    id="check"
                    name="payment"
                    checked={paymentMethod === 'check'}
                    onChange={() => setPaymentMethod('check')}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <label htmlFor="check" className="text-sm text-gray-900 block mb-1">
                      Check payments
                    </label>
                    <p className="text-xs text-gray-600">
                      Please send a check to Store Name, Store Street, Store Town, Store State / County, Store Postcode.
                    </p>
                  </div>
                </div>
              </div>

              {/* Terms */}
              <div className="flex items-start gap-2 mb-4">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="mt-1"
                />
                <label htmlFor="terms" className="text-xs text-gray-700">
                  I have read and agree to the website{' '}
                  <a href="#" className="text-blue-600 underline">
                    terms and conditions
                  </a>{' '}
                  *
                </label>
              </div>

              {/* Upsell */}
              <div className="bg-gray-50 border border-gray-200 p-4 mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=60&h=60&fit=crop"
                    alt="Water bottle"
                    className="w-14 h-14 object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-xs text-gray-900 mb-1 font-medium">
                      Add our Best Selling Water Bottle to your Order
                    </p>
                    <p className="text-sm font-semibold text-gray-900 mb-1">$12.99</p>
                    <button className="text-xs text-blue-600 underline">
                      Click to add
                    </button>
                  </div>
                </div>
              </div>

              {/* Place Order Button */}
              <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 text-sm font-medium flex items-center justify-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                Place order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;