import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { orderService } from '@/service/orderService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Checkout = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const { cartItems, itemsPrice, taxPrice, shippingPrice, totalPrice, clearCart } = useCart();
  
  const [shippingDetails, setShippingDetails] = useState({
    address: '',
    city: '',
    postalCode: '',
    province: '',
    phone: ''
  });
  
  // Set Cash on Delivery as the only payment method
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [isLoading, setIsLoading] = useState(false);
  
  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShippingDetails({
      ...shippingDetails,
      [name]: value
    });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const order = {
        orderItems: cartItems.map(item => ({
          name: item.name,
          qty: item.qty,
          image: item.image,
          price: item.price,
          product: item._id
        })),
        shippingAddress: shippingDetails,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice
      };
      
      const createdOrder = await orderService.createOrder(order);
      
      toast({
        title: 'Order Placed Successfully',
        description: `Order ID: ${createdOrder._id}`
      });
      
      clearCart();
      navigate(`/order/${createdOrder._id}`);
    } catch (error) {
      console.error('Error creating order:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to place your order. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-tech-blue mb-8">Checkout</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit}>
                {/* Shipping Information */}
                <Card className="mb-8">
                  <CardHeader>
                    <CardTitle>Shipping Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="address">Address</Label>
                        <Input
                          id="address"
                          name="address"
                          value={shippingDetails.address}
                          onChange={handleShippingChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input
                          id="city"
                          name="city"
                          value={shippingDetails.city}
                          onChange={handleShippingChange}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="postalCode">Postal Code</Label>
                        <Input
                          id="postalCode"
                          name="postalCode"
                          value={shippingDetails.postalCode}
                          onChange={handleShippingChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="province">Province</Label>
                        <Input
                          id="province"
                          name="province"
                          value={shippingDetails.province}
                          onChange={handleShippingChange}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={shippingDetails.phone}
                        onChange={handleShippingChange}
                        required
                        type="tel"
                      />
                    </div>
                  </CardContent>
                </Card>
                
                {/* Payment Method - Now showing only Cash on Delivery */}
                <Card>
                  <CardHeader>
                    <CardTitle>Payment Method</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center space-x-2">
                      <div className="h-5 w-5 rounded-full border-2 border-primary flex items-center justify-center">
                        <div className="h-2.5 w-2.5 rounded-full bg-primary"></div>
                      </div>
                      <Label className="font-medium">Cash on Delivery</Label>
                    </div>
                    <p className="mt-2 text-sm text-gray-500">
                      Payment will be collected when your order is delivered. Please have the exact amount ready.
                    </p>
                  </CardContent>
                </Card>
              </form>
            </div>
            
            {/* Order Summary */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Items List */}
                  <div className="space-y-2">
                    {cartItems.map((item) => (
                      <div key={item._id} className="flex justify-between">
                        <div className="flex-1">
                          <span>{item.name} </span>
                          <span className="text-tech-gray text-sm">x{item.qty}</span>
                        </div>
                        <div className="text-right">
                          LKR {(item.price * item.qty).toLocaleString()}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between mb-1">
                      <span className="text-tech-gray">Items:</span>
                      <span>LKR {itemsPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between mb-1">
                      <span className="text-tech-gray">Tax:</span>
                      <span>LKR {taxPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between mb-1">
                      <span className="text-tech-gray">Shipping:</span>
                      <span>LKR {shippingPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between font-bold mt-2 pt-2 border-t">
                      <span>Total:</span>
                      <span className="text-tech-blue">
                        LKR {totalPrice.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-tech-blue hover:bg-tech-navy mt-4"
                    disabled={isLoading}
                    onClick={handleSubmit}
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                        <span>Processing...</span>
                      </div>
                    ) : (
                      'Place Order'
                    )}
                  </Button>
                </CardContent>
              </Card>
              
              {/* Additional information */}
              <div className="mt-4 bg-blue-50 rounded-md p-4">
                <h3 className="font-medium text-blue-800 mb-1">Order Information</h3>
                <ul className="text-sm text-blue-700 list-disc pl-5 space-y-1">
                  <li>Orders are typically delivered within 3-5 business days</li>
                  <li>You'll receive an email confirmation once your order is placed</li>
                  <li>Delivery charges are based on your location</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Checkout;