import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { Check, Lock, CreditCard, Truck, ChevronLeft, ShieldCheck } from 'lucide-react';
import { Address } from '../types';

const steps = ['Shipping', 'Payment', 'Review'];

export const Checkout: React.FC = () => {
  const { cart, cartTotal, placeOrder } = useShop();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  const [address, setAddress] = useState<Address>({
    firstName: '', lastName: '', address1: '', city: '', state: '', zip: '', country: 'US', phone: ''
  });

  // Mock shipping cost logic
  const shippingCost = cartTotal >= 150 ? 0 : 12.99;
  const tax = cartTotal * 0.08;
  const finalTotal = cartTotal + shippingCost + tax;

  const handleNext = () => {
    // Basic validation
    if (currentStep === 0) {
      if (!address.firstName || !address.address1 || !address.zip) {
        alert("Please fill in required shipping fields.");
        return;
      }
    }
    setCurrentStep(prev => prev + 1);
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      placeOrder({
        id: Math.random().toString(36).substr(2, 9),
        date: new Date().toISOString(),
        total: finalTotal,
        status: 'Processing',
        items: [...cart]
      });
      setIsProcessing(false);
      navigate('/account'); // Or a dedicated success page
    }, 2000);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
           <div className="flex items-center text-gray-500 hover:text-gray-900 cursor-pointer" onClick={() => navigate('/cart')}>
             <ChevronLeft size={20} /> Back to Cart
           </div>
           <div className="flex items-center text-green-700 gap-2">
             <Lock size={16} /> Secure Checkout
           </div>
        </div>

        {/* Progress */}
        <div className="mb-12">
          <div className="flex justify-between items-center relative max-w-2xl mx-auto">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 -z-10"></div>
            {steps.map((step, idx) => (
              <div key={step} className="flex flex-col items-center bg-gray-50 px-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                  idx < currentStep ? 'bg-green-600 text-white' :
                  idx === currentStep ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {idx < currentStep ? <Check size={20} /> : idx + 1}
                </div>
                <span className={`text-xs mt-2 font-medium ${idx <= currentStep ? 'text-gray-900' : 'text-gray-400'}`}>{step}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Form Area */}
          <div className="flex-grow bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            {currentStep === 0 && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold mb-6">Shipping Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                    <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-gray-900 focus:outline-none"
                      value={address.firstName} onChange={e => setAddress({...address, firstName: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                    <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-gray-900 focus:outline-none"
                      value={address.lastName} onChange={e => setAddress({...address, lastName: e.target.value})} />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
                    <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-gray-900 focus:outline-none"
                      value={address.address1} onChange={e => setAddress({...address, address1: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                    <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-gray-900 focus:outline-none"
                      value={address.city} onChange={e => setAddress({...address, city: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code *</label>
                    <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-gray-900 focus:outline-none"
                      value={address.zip} onChange={e => setAddress({...address, zip: e.target.value})} />
                  </div>
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold mb-6">Payment Method</h2>
                <div className="space-y-4">
                  <div className="border border-gray-900 bg-gray-50 rounded-lg p-4 flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <CreditCard className="text-gray-900" />
                      <span className="font-bold text-gray-900">Credit Card</span>
                    </div>
                    <div className="w-4 h-4 rounded-full border-4 border-gray-900"></div>
                  </div>
                  {/* Mock CC Form */}
                  <div className="pl-4 pt-2 pb-6 border-l-2 border-gray-200 ml-6 space-y-4">
                     <div>
                       <label className="block text-sm text-gray-600 mb-1">Card Number</label>
                       <input type="text" placeholder="0000 0000 0000 0000" className="w-full border p-2 rounded" />
                     </div>
                     <div className="flex gap-4">
                       <div className="flex-1">
                          <label className="block text-sm text-gray-600 mb-1">Expiry</label>
                          <input type="text" placeholder="MM/YY" className="w-full border p-2 rounded" />
                       </div>
                       <div className="flex-1">
                          <label className="block text-sm text-gray-600 mb-1">CVV</label>
                          <input type="text" placeholder="123" className="w-full border p-2 rounded" />
                       </div>
                     </div>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4 flex items-center gap-3 opacity-60">
                    <div className="w-4 h-4 rounded-full border border-gray-400"></div>
                    <span>PayPal</span>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="animate-fade-in">
                <h2 className="text-2xl font-bold mb-6">Review Order</h2>
                <div className="bg-gray-50 rounded-lg p-4 mb-6 text-sm">
                   <h3 className="font-bold text-gray-900 mb-2">Shipping to:</h3>
                   <p>{address.firstName} {address.lastName}</p>
                   <p>{address.address1}, {address.city}, {address.zip}</p>
                </div>
                <div className="space-y-4">
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between items-center border-b border-gray-100 pb-4">
                       <div className="flex items-center gap-4">
                         <div className="w-16 h-16 bg-gray-100 rounded overflow-hidden">
                           <img src={item.image} className="w-full h-full object-cover" alt="" />
                         </div>
                         <div>
                           <p className="font-bold">{item.title}</p>
                           <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                         </div>
                       </div>
                       <div className="font-bold">${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 flex justify-between">
               {currentStep > 0 ? (
                 <button onClick={() => setCurrentStep(prev => prev - 1)} className="px-6 py-3 border border-gray-300 rounded-lg font-bold text-gray-600 hover:bg-gray-50">Back</button>
               ) : <div></div>}

               {currentStep < 2 ? (
                 <button onClick={handleNext} className="px-8 py-3 bg-gray-900 text-white rounded-lg font-bold hover:bg-black">Continue</button>
               ) : (
                 <button onClick={handlePlaceOrder} disabled={isProcessing} className="px-8 py-3 bg-gray-900 text-white rounded-lg font-bold hover:bg-black flex items-center gap-2">
                   {isProcessing ? 'Processing...' : 'Place Order'}
                 </button>
               )}
            </div>
          </div>

          {/* Sidebar Summary */}
          <div className="w-full lg:w-80 flex-shrink-0">
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-4">
                <h3 className="font-bold text-lg mb-4">Order Summary</h3>
                <div className="space-y-2 text-sm text-gray-600 border-b border-gray-100 pb-4 mb-4">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>{shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax (8%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex justify-between font-bold text-xl text-gray-900">
                   <span>Total</span>
                   <span>${finalTotal.toFixed(2)}</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};