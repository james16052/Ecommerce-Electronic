import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-light py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-20">
            <ShoppingBag size={64} className="mx-auto text-gray-400 mb-4" />
            <h1 className="text-3xl font-bold text-dark mb-4">Your cart is empty</h1>
            <p className="text-gray-600 mb-8">Start shopping to add items to your cart</p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-bold hover:bg-secondary transition-colors"
            >
              <ShoppingBag size={20} />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const total = getCartTotal();
  const tax = Math.round(total * 0.16); // 16% VAT
  const shipping = total > 10000 ? 0 : 500; // Free shipping above 10k
  const grandTotal = total + tax + shipping;

  return (
    <div className="min-h-screen bg-light py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-primary hover:text-secondary font-bold mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Continue Shopping
        </Link>

        <h1 className="text-4xl font-bold text-dark mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              {cart.map((item) => (
                <div
                  key={item._id}
                  className="flex gap-4 p-6 border-b border-gray-200 hover:bg-light transition-colors"
                >
                  {/* Image */}
                  <div className="flex-shrink-0">
                    <img
                      src={item.images?.[0] || item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-dark mb-2">{item.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">{item.brand}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-primary">
                        KSh {item.price.toLocaleString()}
                      </span>
                      <span className="text-sm text-gray-600">
                        x {item.quantity} = KSh {(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Quantity & Actions */}
                  <div className="flex flex-col items-end gap-4">
                    {/* Quantity Controls */}
                    <div className="flex items-center border border-gray-300 rounded-lg bg-white">
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        className="p-2 hover:bg-light transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item._id, parseInt(e.target.value) || 1)}
                        className="w-12 text-center font-bold outline-none bg-transparent"
                      />
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        className="p-2 hover:bg-light transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="flex items-center gap-2 text-red-600 hover:text-red-700 font-bold transition-colors"
                    >
                      <Trash2 size={18} />
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Clear Cart Button */}
            <button
              onClick={clearCart}
              className="mt-4 text-red-600 hover:text-red-700 font-bold transition-colors"
            >
              Clear entire cart
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <h2 className="text-2xl font-bold text-dark mb-6">Order Summary</h2>

              {/* Summary Items */}
              <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal ({cart.length} items)</span>
                  <span className="font-bold">KSh {total.toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span className="font-bold">
                    {shipping === 0 ? (
                      <span className="text-green-600">FREE</span>
                    ) : (
                      `KSh ${shipping.toLocaleString()}`
                    )}
                  </span>
                </div>

                <div className="flex justify-between text-gray-700">
                  <span>Tax (16% VAT)</span>
                  <span className="font-bold">KSh {tax.toLocaleString()}</span>
                </div>
              </div>

              {/* Total */}
              <div className="mb-6 p-4 bg-light rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-dark">Grand Total</span>
                  <span className="text-3xl font-bold text-primary">
                    KSh {grandTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Checkout Button */}
              <Link
                to="/checkout"
                className="block w-full bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-lg font-bold text-center hover:shadow-lg transform hover:scale-105 transition-all duration-200 mb-3"
              >
                Proceed to Checkout
              </Link>

              {/* Continue Shopping */}
              <Link
                to="/products"
                className="block w-full bg-light text-primary py-3 rounded-lg font-bold text-center hover:bg-gray-200 transition-colors"
              >
                Continue Shopping
              </Link>

              {/* Info */}
              {shipping === 0 && (
                <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-sm text-green-700 font-semibold">
                    ✓ You qualify for FREE shipping!
                  </p>
                </div>
              )}
              {shipping > 0 && total < 10000 && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-700 font-semibold">
                    Add KSh {(10000 - total).toLocaleString()} more for FREE shipping
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;