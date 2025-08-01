import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trash2, ArrowRight, Minus, Plus } from 'lucide-react';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, itemsPrice, taxPrice, shippingPrice, totalPrice } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (isAuthenticated) {
      navigate('/checkout');
    } else {
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl font-bold text-tech-blue mb-6">Shopping Cart</h1>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <h2 className="text-xl font-semibold mb-4">Your cart is empty</h2>
              <p className="text-tech-gray mb-6">Add some products to your cart to continue shopping.</p>
              <Button asChild className="bg-tech-blue hover:bg-tech-navy">
                <Link to="/products">Browse Products</Link>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-tech-blue mb-6">Shopping Cart</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              {cartItems.map((item) => (
                <div key={item._id} className="flex flex-col sm:flex-row items-center bg-white p-4 rounded-lg shadow-md mb-4">
                  <div className="sm:w-24 sm:h-24 w-full h-48 bg-gray-100 rounded-md overflow-hidden mb-4 sm:mb-0 sm:mr-4">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-grow">
                    <Link to={`/products/${item._id}`} className="text-tech-blue hover:text-tech-accent font-medium">
                      {item.name}
                    </Link>
                    <div className="flex justify-between mt-2">
                      <div className="flex items-center">
                        <button
                          disabled={item.qty <= 1}
                          onClick={() => updateQuantity(item._id, Math.max(1, item.qty - 1))}
                          className="p-1 rounded-full border border-gray-300 disabled:opacity-50"
                          title="Decrease quantity"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="mx-2 w-8 text-center">{item.qty}</span>
                        <button
                          disabled={item.qty >= item.countInStock}
                          onClick={() => updateQuantity(item._id, Math.min(item.qty + 1, item.countInStock))}
                          className="p-1 rounded-full border border-gray-300 disabled:opacity-50"
                          title="Increase quantity"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="font-bold text-tech-blue">
                        LKR {(item.price * item.qty).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="mt-4 sm:mt-0 sm:ml-4 text-red-500 hover:text-red-700"
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              ))}
            </div>
            
            {/* Cart Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold mb-4 text-tech-blue">Order Summary</h2>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-tech-gray">Items ({cartItems.reduce((acc, item) => acc + item.qty, 0)}):</span>
                    <span>LKR {itemsPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-tech-gray">Tax:</span>
                    <span>LKR {taxPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-tech-gray">Shipping:</span>
                    <span>LKR {shippingPrice.toLocaleString()}</span>
                  </div>
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between font-bold">
                      <span>Total:</span>
                      <span className="text-tech-blue">LKR {totalPrice.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                
                <Button 
                  className="w-full bg-tech-blue hover:bg-tech-navy flex items-center justify-center"
                  onClick={handleCheckout}
                >
                  Proceed to Checkout <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Cart;