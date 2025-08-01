import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import api from '@/service/api';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { ArrowLeft, PackageCheck, AlertTriangle } from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AdminLayout from '@/components/layouts/AdminLayout';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const OrderDetails = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const { user } = useAuth();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/orders/${id}`);
        setOrder(data);
      } catch (err) {
        console.error('Error fetching order:', err);
        setError('Failed to load order details');

        toast({
          variant: "destructive",
          title: "Error",
          description: "Could not load order details"
        });
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchOrder();
    }
  }, [id, toast]);

  const formatDate = (dateString) => {
    if (!dateString) return 'Not available';
    return new Date(dateString).toLocaleString();
  };

  const formatCurrency = (amount) => {
    if (amount === undefined || amount === null) return 'LKR 0';
    return `LKR ${Number(amount).toLocaleString()}`;
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6 max-w-6xl">
        <div className="flex justify-center items-center h-60">
          <div className="animate-spin h-10 w-10 border-4 border-tech-blue border-t-transparent rounded-full"></div>
          <span className="ml-3">Loading order details...</span>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="container mx-auto p-6 max-w-6xl">
        <div className="bg-red-50 p-6 rounded-lg text-center">
          <AlertTriangle className="h-12 w-12 mx-auto text-red-500 mb-4" />
          <h2 className="text-xl font-bold text-red-700 mb-2">Order Not Found</h2>
          <p className="text-red-600 mb-6">We couldn't find the order you're looking for.</p>
          <Button asChild>
            <Link to="/orders">View All Orders</Link>
          </Button>
        </div>
      </div>
    );
  }

  // Security check - only allow users to see their own orders
  if (user && order.user && user._id !== order.user._id) {
    return (
      <div className="container mx-auto p-6 max-w-6xl">
        <div className="bg-yellow-50 p-6 rounded-lg text-center">
          <AlertTriangle className="h-12 w-12 mx-auto text-yellow-500 mb-4" />
          <h2 className="text-xl font-bold text-yellow-700 mb-2">Access Denied</h2>
          <p className="text-yellow-600 mb-6">You don't have permission to view this order.</p>
          <Button asChild>
            <Link to="/orders">View Your Orders</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
      <div className="container mx-auto p-4 md:p-6 max-w-6xl">
        <div className="mb-6">
          <Button variant="outline" size="sm" asChild className="mb-4">
            <Link to="/orders">
              <ArrowLeft className="h-4 w-4 mr-2" /> Back to Orders
            </Link>
          </Button>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold flex items-center flex-wrap gap-2">
                Order Details
                <Badge variant="outline" className="text-gray-500">
                  #{order._id}
                </Badge>

                <Badge
                  className={`ml-2 ${order.isDelivered ? 'bg-green-500' : order.isPaid ? 'bg-blue-500' : 'bg-yellow-500'}`}
                >
                  {order.isDelivered
                    ? 'Delivered'
                    : order.isPaid
                      ? 'Processing'
                      : 'Awaiting Payment'}
                </Badge>
              </h1>
              <p className="text-gray-600">
                Ordered on {formatDate(order.createdAt)}
              </p>
            </div>
          </div>
        </div>

        {/* Order Status Overview */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className={`${order.isPaid ? 'border-green-200' : 'border-yellow-200'}`}>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Payment Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-lg font-medium ${order.isPaid ? 'text-green-600' : 'text-yellow-600'}`}>
                {order.isPaid ? 'Paid' : 'Pending Payment'}
              </div>
              <p className="text-gray-500 mt-1">
                {order.isPaid
                  ? `Payment completed on ${formatDate(order.paidAt)}`
                  : 'Your payment is being processed or is pending.'}
              </p>
              <div className="mt-3">
                <span className="text-gray-600 block">Payment Method:</span>
                <span className="font-medium">{order.paymentMethod}</span>
              </div>
            </CardContent>
          </Card>

          <Card className={`${order.isDelivered ? 'border-green-200' : 'border-blue-200'}`}>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Delivery Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-lg font-medium ${order.isDelivered ? 'text-green-600' : 'text-blue-600'}`}>
                {order.isDelivered ? 'Delivered' : 'In Process'}
              </div>
              <p className="text-gray-500 mt-1">
                {order.isDelivered
                  ? `Your package was delivered on ${formatDate(order.deliveredAt)}`
                  : order.isPaid
                    ? 'Your order is being processed for shipping'
                    : 'Your order will be processed once payment is confirmed'}
              </p>
              <div className="mt-3">
                <span className="text-gray-600 block">Shipping to:</span>
                <span className="font-medium">
                  {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.province} {order.shippingAddress.postalCode}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {/* Order Items */}
            <Card className="mb-6">
              <CardHeader className="border-b bg-muted/20">
                <CardTitle>Order Items</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y">
                  {order.orderItems.map((item) => (
                    <div key={item._id} className="flex items-center p-4">
                      <div className="w-16 h-16 bg-gray-100 rounded-md overflow-hidden mr-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src = "https://via.placeholder.com/150";
                          }}
                        />
                      </div>
                      <div className="flex-grow">
                        <Link to={`/products/${item.product}`} className="font-medium hover:underline">
                          {item.name}
                        </Link>
                        <div className="text-sm text-gray-500">
                          {item.qty} × {formatCurrency(item.price)}
                        </div>
                      </div>
                      <div className="font-medium">
                        {formatCurrency(item.qty * item.price)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Shipping Information */}
            <Card>
              <CardHeader className="border-b bg-muted/20">
                <CardTitle>Shipping Information</CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Shipping Address</h3>
                    <p className="mb-1">{order.shippingAddress.address}</p>
                    <p className="mb-1">
                      {order.shippingAddress.city}, {order.shippingAddress.province} {order.shippingAddress.postalCode}
                    </p>
                    <p><strong>Phone:</strong> {order.shippingAddress.phone}</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-2">Shipping Updates</h3>
                    {order.isDelivered ? (
                      <div className="flex items-start">
                        <PackageCheck className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                        <div>
                          <p className="font-medium text-green-700">Package Delivered</p>
                          <p className="text-sm text-gray-600">
                            Your order was delivered on {formatDate(order.deliveredAt)}
                          </p>
                        </div>
                      </div>
                    ) : order.isPaid ? (
                      <div className="flex items-start">
                        <PackageCheck className="h-5 w-5 text-blue-500 mr-2 mt-0.5" />
                        <div>
                          <p className="font-medium text-blue-700">Order Processing</p>
                          <p className="text-sm text-gray-600">
                            Your order is being prepared for shipping
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start">
                        <AlertTriangle className="h-5 w-5 text-yellow-500 mr-2 mt-0.5" />
                        <div>
                          <p className="font-medium text-yellow-700">Awaiting Payment</p>
                          <p className="text-sm text-gray-600">
                            Your order will be processed once payment is confirmed
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card>
              <CardHeader className="border-b bg-muted/20">
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Items:</span>
                    <span>{formatCurrency(order.itemsPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping:</span>
                    <span>{formatCurrency(order.shippingPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tax:</span>
                    <span>{formatCurrency(order.taxPrice)}</span>
                  </div>
                  <div className="flex justify-between font-bold pt-2 mt-2 border-t">
                    <span>Total:</span>
                    <span className="text-tech-blue">{formatCurrency(order.totalPrice)}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="bg-muted/10 border-t">
                {!order.isPaid && order.paymentMethod === 'PayPal' && (
                  <div className="w-full">
                    <p className="text-sm text-center mb-4">Payment pending via PayPal</p>
                    {/* PayPal button would go here */}
                    <Button className="w-full" variant="outline">
                      Pay with PayPal
                    </Button>
                  </div>
                )}

                {!order.isPaid && order.paymentMethod === 'Cash on Delivery' && (
                  <div className="w-full p-4 bg-yellow-50 rounded-md">
                    <p className="text-sm text-center text-yellow-700">
                      Payment will be collected upon delivery
                    </p>
                  </div>
                )}

                {order.isPaid && !order.isDelivered && (
                  <div className="w-full p-4 bg-blue-50 rounded-md">
                    <p className="text-sm text-center text-blue-700">
                      Your order has been paid and is being processed for shipping
                    </p>
                  </div>
                )}

                {order.isDelivered && (
                  <div className="w-full p-4 bg-green-50 rounded-md">
                    <p className="text-sm text-center text-green-700">
                      Your order has been delivered. Thank you for shopping with us!
                    </p>
                  </div>
                )}
              </CardFooter>
            </Card>

            <div className="mt-6">
              <Button asChild variant="outline" className="w-full">
                <Link to="/products">
                  Continue Shopping
                </Link>
              </Button>
            </div>

            {/* Customer support information */}
            <Card className="mt-6">
              <CardContent className="p-4">
                <h3 className="font-medium mb-2">Need help with your order?</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Contact our customer support team if you have any questions about your order.
                </p>
                <Button variant="outline" className="w-full" asChild>
                  <Link to="/contact">
                    Contact Support
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
  );
};

export default OrderDetails;