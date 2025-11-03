import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { CreditCard, ShoppingBag, ArrowLeft } from 'lucide-react';

const Checkout = () => {
  const { user } = useAuth();
  const { cart, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
    if (cart.length === 0) {
      navigate('/cart');
    }
  }, [user, cart, navigate]);

  const total = getCartTotal();
  const tax = Math.round(total * 0.16);
  const shipping = total > 10000 ? 0 : 500;
  const grandTotal = total + tax + shipping;

  return (
    <div className="min-h-screen bg-light py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate('/cart')}
          className="flex items-center gap-2 text-primary hover:text-secondary font-bold mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Cart
        </button>

        <h1 className="text-4xl font-bold text-dark mb-8">Checkout</h1>

        {/* Coming Soon Message */}
        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
          <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CreditCard size={48} className="text-accent" />
          </div>
          
          <h2 className="text-3xl font-bold text-dark mb-4">Payment Integration Coming Soon!</h2>
          
          <p className="text-xl text-gray-600 mb-8">
            We're working on integrating M-Pesa and other payment methods.
          </p>

          <div className="bg-light p-6 rounded-lg mb-8">
            <h3 className="text-lg font-bold text-dark mb-4">Your Order Summary</h3>
            <div className="space-y-2 text-left max-w-md mx-auto">
              <div className="flex justify-between">
                <span>Items ({cart.length}):</span>
                <span className="font-bold">KSh {total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span className="font-bold">
                  {shipping === 0 ? (
                    <span className="text-green-600">FREE</span>
                  ) : (
                    `KSh ${shipping.toLocaleString()}`
                  )}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Tax (16%):</span>
                <span className="font-bold">KSh {tax.toLocaleString()}</span>
              </div>
              <div className="border-t pt-2 mt-2 flex justify-between text-xl">
                <span className="font-bold">Total:</span>
                <span className="font-bold text-primary">KSh {grandTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/cart')}
              className="bg-gray-300 text-dark px-6 py-3 rounded-lg font-bold hover:bg-gray-400 transition-colors"
            >
              Back to Cart
            </button>
            <button
              onClick={() => navigate('/products')}
              className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-lg font-bold hover:shadow-lg transition-all"
            >
              Continue Shopping
            </button>
          </div>
        </div>

        {/* Features Coming */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-dark mb-4">Payment Methods Coming Soon:</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-4 bg-light rounded-lg">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                📱
              </div>
              <div>
                <p className="font-bold">M-Pesa</p>
                <p className="text-sm text-gray-600">Mobile payment</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-light rounded-lg">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                💳
              </div>
              <div>
                <p className="font-bold">Card Payment</p>
                <p className="text-sm text-gray-600">Visa, Mastercard</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-light rounded-lg">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                🏪
              </div>
              <div>
                <p className="font-bold">Cash on Delivery</p>
                <p className="text-sm text-gray-600">Pay when delivered</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;