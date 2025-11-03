import { Link } from 'react-router-dom';
import { ShoppingBag, Zap, Shield, TruckIcon } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary via-secondary to-accent text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-pulse">
            ⚡ Welcome to ElectroShop
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100">
            Your one-stop shop for the latest electronics & gadgets
          </p>
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 bg-white text-primary px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-200"
          >
            <ShoppingBag size={24} />
            <span>Shop Now</span>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-light">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-dark mb-12">
            Why Choose Us?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
              <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Zap size={32} />
              </div>
              <h3 className="text-xl font-bold text-center mb-3 text-dark">Fast Delivery</h3>
              <p className="text-gray-600 text-center">
                Get your products delivered within 24-48 hours across Kenya
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
              <div className="bg-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Shield size={32} />
              </div>
              <h3 className="text-xl font-bold text-center mb-3 text-dark">Secure Payments</h3>
              <p className="text-gray-600 text-center">
                Pay securely with M-Pesa or card. Your data is always protected
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
              <div className="bg-accent text-dark w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                <TruckIcon size={32} />
              </div>
              <h3 className="text-xl font-bold text-center mb-3 text-dark">Free Shipping</h3>
              <p className="text-gray-600 text-center">
                Enjoy free shipping on orders above KSh 10,000
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-dark mb-12">
            Browse by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Link 
              to="/products?category=smartphones" 
              className="bg-gradient-to-br from-primary to-secondary text-white p-6 rounded-xl text-center font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all"
            >
              📱 Smartphones
            </Link>
            <Link 
              to="/products?category=laptops" 
              className="bg-gradient-to-br from-secondary to-accent text-white p-6 rounded-xl text-center font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all"
            >
              💻 Laptops
            </Link>
            <Link 
              to="/products?category=audio" 
              className="bg-gradient-to-br from-accent to-primary text-white p-6 rounded-xl text-center font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all"
            >
              🎧 Audio
            </Link>
            <Link 
              to="/products?category=accessories" 
              className="bg-gradient-to-br from-primary to-accent text-white p-6 rounded-xl text-center font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all"
            >
              🔌 Accessories
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-dark to-gray-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Shop?</h2>
          <p className="text-xl mb-8 text-gray-300">
            Discover amazing deals on the latest electronics
          </p>
          <Link
            to="/products"
            className="inline-block bg-accent text-dark px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transform hover:scale-105 transition-all duration-200"
          >
            View All Products
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;