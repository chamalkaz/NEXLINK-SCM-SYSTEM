import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { adminProductService } from '@/service/adminService';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Truck, XCircle, CheckCircle, Clock, DollarSign, Printer } from 'lucide-react';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardFooter
} from '@/components/ui/card';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
    Badge
} from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import AdminLayout from '@/components/layouts/AdminLayout';

const AdminOrderDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { toast } = useToast();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isDelivering, setIsDelivering] = useState(false);
    const [isProcessingPayment, setIsProcessingPayment] = useState(false);
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [showDeliverDialog, setShowDeliverDialog] = useState(false);
    const [showPaymentDialog, setShowPaymentDialog] = useState(false);
    const [confirmPaymentReceived, setConfirmPaymentReceived] = useState(false);
    const [paymentNote, setPaymentNote] = useState('');

    // Add this function to your adminService.ts
    const markOrderAsPaid = async () => {
        try {
            setIsProcessingPayment(true);

            // Call the backend endpoint to mark as paid
            const updatedOrder = await adminProductService.markOrderAsPaid(id, {
                receivedBy: "Admin", // You can replace with actual admin name
                note: paymentNote,
                amountReceived: order.totalPrice,
                receivedAt: new Date().toISOString()
            });

            setOrder(updatedOrder);
            setConfirmPaymentReceived(false);
            setPaymentNote('');

            toast({
                title: "Success",
                description: "Payment marked as received successfully"
            });

            return updatedOrder;
        } catch (err) {
            console.error('Error marking payment as received:', err);

            toast({
                variant: "destructive",
                title: "Error",
                description: `Failed to update payment status: ${err.message || 'Unknown error'}`
            });

            throw err;
        } finally {
            setIsProcessingPayment(false);
            setShowPaymentDialog(false);
        }
    };

    useEffect(() => {
        fetchOrder();
    }, [id]);

    const fetchOrder = async () => {
        if (!id) {
            setError("No order ID provided");
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            console.log("Fetching order with ID:", id);

            const data = await adminProductService.getOrderById(id);
            console.log("Order data received:", data);

            if (data) {
                setOrder(data);
                setError(null);
            } else {
                setError("No data returned from the server");
            }
        } catch (err) {
            console.error('Error fetching order:', err);

            if (err.response) {
                console.error("Error response:", {
                    status: err.response.status,
                    statusText: err.response.statusText,
                    data: err.response.data
                });
            }

            setError('Failed to load order details');

            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to load order details"
            });
        } finally {
            setLoading(false);
        }
    };

    const handleMarkDelivered = async () => {
        setShowDeliverDialog(false);

        try {
            setIsDelivering(true);

            toast({
                title: "Processing",
                description: "Updating delivery status..."
            });

            const updatedOrder = await adminProductService.markOrderAsDelivered(id);
            setOrder(updatedOrder);

            // If this is a Cash on Delivery order that's being delivered,
            // and it's not marked as paid yet, ask if payment was received
            if (updatedOrder.paymentMethod === "Cash on Delivery" && !updatedOrder.isPaid) {
                setShowPaymentDialog(true);
            }

            toast({
                title: "Success",
                description: "Order marked as delivered successfully"
            });
        } catch (err) {
            console.error('Error marking as delivered:', err);

            toast({
                variant: "destructive",
                title: "Error",
                description: `Failed to mark order as delivered: ${err.message || 'Unknown error'}`
            });
        } finally {
            setIsDelivering(false);
        }
    };

    const handleDeleteOrder = async () => {
        try {
            await adminProductService.deleteOrder(id);

            toast({
                title: "Success",
                description: "Order deleted successfully"
            });

            navigate('/admin/orders');
        } catch (err) {
            console.error('Error deleting order:', err);

            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to delete order"
            });

            setShowDeleteDialog(false);
        }
    };

    const handleGenerateInvoice = async () => {
        try {
            // Show loading toast
            toast({
                title: "Processing",
                description: "Generating invoice..."
            });

            // Call API to generate invoice (use responseType: 'blob' to handle binary data)
            const response = await adminProductService.generateOrderInvoice(id);

            // Create a blob from the PDF data
            const blob = new Blob([response.data], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(blob);

            // Open the PDF in a new window
            window.open(url, '_blank');

            toast({
                title: "Success",
                description: "Invoice generated successfully"
            });
        } catch (err) {
            console.error('Error generating invoice:', err);

            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to generate invoice"
            });
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleString();
    };

    const formatCurrency = (amount) => {
        if (amount === undefined || amount === null) return 'LKR 0';
        return `LKR ${Number(amount).toLocaleString()}`;
    };

    if (loading) {
        return (
            <div className="p-8 flex justify-center items-center">
                <div className="animate-spin h-10 w-10 border-t-2 border-b-2 border-tech-blue rounded-full"></div>
                <p className="ml-4">Loading order details...</p>
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="p-8">
                <div className="text-center bg-red-50 p-6 rounded-lg">
                    <h2 className="text-xl font-semibold text-red-700 mb-2">Error</h2>
                    <p className="text-red-600 mb-4">{error || "Order not found"}</p>
                    <Button asChild>
                        <Link to="/admin/orders">Back to Orders</Link>
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <AdminLayout>
            <div className="p-6">
                {/* Header with Actions */}
                <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center">
                        <Button
                            variant="outline"
                            size="sm"
                            asChild
                            className="mr-4"
                        >
                            <Link to="/admin/orders">
                                <ArrowLeft className="h-4 w-4 mr-1" /> Back
                            </Link>
                        </Button>
                        <div>
                            <h1 className="text-2xl font-bold flex items-center">
                                Order Details
                                <Badge variant="outline" className="ml-2 text-gray-500">
                                    #{order._id}
                                </Badge>
                            </h1>
                            <p className="text-gray-500">
                                Created on {formatDate(order.createdAt)}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2 self-end sm:self-auto">
                        <Button
                            variant="outline"
                            onClick={handleGenerateInvoice}
                        >
                            <Printer className="h-4 w-4 mr-2" />
                            Generate Invoice
                        </Button>

                        <Button
                            variant="outline"
                            className="border-red-500 text-red-500 hover:bg-red-50"
                            onClick={() => setShowDeleteDialog(true)}
                            disabled={order.isDelivered}
                        >
                            <XCircle className="h-4 w-4 mr-2" />
                            Delete Order
                        </Button>
                    </div>
                </div>

                {/* Order Status Overview */}
                <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className={`${order.isPaid ? 'border-green-200' : 'border-yellow-200'}`}>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">Payment Status</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center">
                                {order.isPaid ? (
                                    <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                                ) : (
                                    <Clock className="h-5 w-5 text-yellow-500 mr-2" />
                                )}
                                <span className={`font-semibold ${order.isPaid ? 'text-green-700' : 'text-yellow-700'}`}>
                                    {order.isPaid ? 'Paid' : 'Pending Payment'}
                                </span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                                {order.isPaid
                                    ? `Paid on ${formatDate(order.paidAt)}`
                                    : 'Awaiting payment'}
                            </p>

                            {/* Add payment action button if it's Cash on Delivery and not paid */}
                            {order.paymentMethod === 'Cash on Delivery' && !order.isPaid && (
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="mt-2"
                                    onClick={() => setShowPaymentDialog(true)}
                                >
                                    <DollarSign className="h-3 w-3 mr-1" />
                                    Mark as Paid
                                </Button>
                            )}
                        </CardContent>
                    </Card>

                    <Card className={`${order.isDelivered ? 'border-green-200' : 'border-yellow-200'}`}>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">Delivery Status</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center">
                                {order.isDelivered ? (
                                    <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                                ) : (
                                    <Clock className="h-5 w-5 text-yellow-500 mr-2" />
                                )}
                                <span className={`font-semibold ${order.isDelivered ? 'text-green-700' : 'text-yellow-700'}`}>
                                    {order.isDelivered ? 'Delivered' : 'Not Delivered'}
                                </span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                                {order.isDelivered
                                    ? `Delivered on ${formatDate(order.deliveredAt)}`
                                    : order.isPaid ? 'Ready to be shipped' : 'Waiting for payment'}
                            </p>

                            {/* Show delivery action button if not delivered yet */}
                            {!order.isDelivered && (
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="mt-2"
                                    disabled={!order.isPaid && order.paymentMethod !== 'Cash on Delivery'}
                                    onClick={() => setShowDeliverDialog(true)}
                                >
                                    <Truck className="h-3 w-3 mr-1" />
                                    Mark as Delivered
                                </Button>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">Order Total</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {formatCurrency(order.totalPrice)}
                            </div>
                            <p className="text-sm text-muted-foreground">
                                {order.orderItems?.length || 0} item(s)
                            </p>
                            <p className="text-sm text-muted-foreground mt-1">
                                Payment method: <span className="font-medium">{order.paymentMethod}</span>
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                        {/* Order Items */}
                        <Card className="mb-6">
                            <CardHeader className="border-b bg-muted/20">
                                <CardTitle>Order Items</CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="divide-y">
                                    {order.orderItems && order.orderItems.map((item) => (
                                        <div key={item._id} className="flex items-center p-4">
                                            <div className="w-16 h-16 bg-gray-100 rounded-md overflow-hidden mr-4">
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover"
                                                    onError={(e) => {
                                                        const target = e.target as HTMLImageElement;
                                                        target.src = "https://via.placeholder.com/150";
                                                    }}
                                                />
                                            </div>
                                            <div className="flex-grow">
                                                <Link
                                                    to={`/admin/product/${item.product}/edit`}
                                                    className="font-medium hover:underline"
                                                >
                                                    {item.name}
                                                </Link>
                                                <div className="text-sm text-muted-foreground">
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
                            <CardFooter className="bg-muted/20 justify-end border-t">
                                <div className="text-sm font-medium">
                                    Total: {formatCurrency(order.itemsPrice)}
                                </div>
                            </CardFooter>
                        </Card>

                        {/* Customer Information */}
                        <Card className="mb-6">
                            <CardHeader className="border-b bg-muted/20">
                                <CardTitle>Customer Information</CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <h3 className="text-lg font-medium mb-2">Customer Details</h3>
                                        <p className="mb-1"><strong>Name:</strong> {order.user?.name || 'N/A'}</p>
                                        <p className="mb-1"><strong>Email:</strong> {order.user?.email || 'N/A'}</p>
                                        <p><strong>User ID:</strong> {order.user?._id || 'N/A'}</p>

                                        <div className="mt-4 pt-4 border-t">
                                            <h4 className="font-medium mb-2">Payment Method</h4>
                                            <p>{order.paymentMethod}</p>

                                            {/* Show payment details if available */}
                                            {order.isPaid && order.paymentResult && (
                                                <div className="mt-2 text-sm">
                                                    <p><strong>Payment ID:</strong> {order.paymentResult.id || 'N/A'}</p>
                                                    <p><strong>Status:</strong> {order.paymentResult.status || 'Completed'}</p>
                                                    {order.paymentResult.update_time && (
                                                        <p><strong>Update Time:</strong> {formatDate(order.paymentResult.update_time)}</p>
                                                    )}
                                                    {order.paymentResult.email_address && (
                                                        <p><strong>Email:</strong> {order.paymentResult.email_address}</p>
                                                    )}
                                                    {/* Display notes if available */}
                                                    {order.paymentResult.note && (
                                                        <p><strong>Note:</strong> {order.paymentResult.note}</p>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-medium mb-2">Shipping Address</h3>
                                        <p className="mb-1">{order.shippingAddress?.address}</p>
                                        <p className="mb-1">{order.shippingAddress?.city}, {order.shippingAddress?.province || ''} {order.shippingAddress?.postalCode}</p>
                                        <p><strong>Phone:</strong> {order.shippingAddress?.phone || 'N/A'}</p>

                                        {order.isDelivered && (
                                            <div className="mt-4 pt-4 border-t">
                                                <h4 className="font-medium mb-1">Delivery Information</h4>
                                                <p><strong>Delivered on:</strong> {formatDate(order.deliveredAt)}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Order Summary & Actions */}
                    <div>
                        {/* Order Summary */}
                        <Card className="mb-6">
                            <CardHeader className="border-b bg-muted/20">
                                <CardTitle>Order Summary</CardTitle>
                            </CardHeader>
                            <CardContent className="p-4">
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Items:</span>
                                        <span>{formatCurrency(order.itemsPrice)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Shipping:</span>
                                        <span>{formatCurrency(order.shippingPrice)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Tax:</span>
                                        <span>{formatCurrency(order.taxPrice)}</span>
                                    </div>
                                    <div className="flex justify-between font-bold pt-2 mt-2 border-t">
                                        <span>Total:</span>
                                        <span>{formatCurrency(order.totalPrice)}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Action Buttons */}
                        <Card className="mb-6">
                            <CardHeader className="border-b bg-muted/20">
                                <CardTitle>Order Actions</CardTitle>
                            </CardHeader>
                            <CardContent className="p-4 space-y-4">
                                {/* Payment actions */}
                                {!order.isPaid && (
                                    <div>
                                        <h3 className="font-medium mb-2">Payment Status</h3>
                                        <Button
                                            className="w-full bg-blue-600 hover:bg-blue-700"
                                            disabled={isProcessingPayment}
                                            onClick={() => setShowPaymentDialog(true)}
                                        >
                                            {isProcessingPayment ? (
                                                <>
                                                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                                                    Processing...
                                                </>
                                            ) : (
                                                <>
                                                    <DollarSign className="h-4 w-4 mr-2" />
                                                    Mark as Paid
                                                </>
                                            )}
                                        </Button>
                                    </div>
                                )}

                                {/* Delivery actions */}
                                {!order.isDelivered && (
                                    <div>
                                        <h3 className="font-medium mb-2">Delivery Status</h3>
                                        <Button
                                            className="w-full bg-green-600 hover:bg-green-700"
                                            disabled={isDelivering || (!order.isPaid && order.paymentMethod !== 'Cash on Delivery')}
                                            onClick={() => setShowDeliverDialog(true)}
                                        >
                                            {isDelivering ? (
                                                <>
                                                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                                                    Processing...
                                                </>
                                            ) : (
                                                <>
                                                    <Truck className="h-4 w-4 mr-2" />
                                                    Mark as Delivered
                                                </>
                                            )}
                                        </Button>

                                        {!order.isPaid && order.paymentMethod !== 'Cash on Delivery' && (
                                            <p className="text-xs text-yellow-600 mt-1">
                                                Order must be paid first (except for Cash on Delivery orders)
                                            </p>
                                        )}
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Order Timeline/Status */}
                        <Card>
                            <CardHeader className="border-b bg-muted/20">
                                <CardTitle>Order Timeline</CardTitle>
                            </CardHeader>
                            <CardContent className="p-4">
                                <div className="space-y-4">
                                    <div className="flex items-start">
                                        <div className="mr-3 flex flex-col items-center">
                                            <div className="h-3 w-3 rounded-full bg-green-500"></div>
                                            <div className="h-full w-px bg-gray-300"></div>
                                        </div>
                                        <div>
                                            <p className="font-medium">Order Placed</p>
                                            <p className="text-sm text-gray-500">{formatDate(order.createdAt)}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start">
                                        <div className="mr-3 flex flex-col items-center">
                                            <div className={`h-3 w-3 rounded-full ${order.isPaid ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                            <div className="h-full w-px bg-gray-300"></div>
                                        </div>
                                        <div>
                                            <p className="font-medium">Payment {order.isPaid ? 'Completed' : 'Pending'}</p>
                                            <p className="text-sm text-gray-500">
                                                {order.isPaid ? formatDate(order.paidAt) : 'Waiting for payment'}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start">
                                        <div className="mr-3 flex flex-col items-center">
                                            <div className={`h-3 w-3 rounded-full ${order.isDelivered ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                        </div>
                                        <div>
                                            <p className="font-medium">Delivery {order.isDelivered ? 'Completed' : 'Pending'}</p>
                                            <p className="text-sm text-gray-500">
                                                {order.isDelivered ? formatDate(order.deliveredAt) : 'Not yet delivered'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Delete Confirmation Dialog */}
                <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure you want to delete this order?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete order #{order._id} from the system.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                                onClick={handleDeleteOrder}
                                className="bg-red-600 hover:bg-red-700 text-white"
                            >
                                Delete Order
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>

                {/* Delivery Confirmation Dialog */}
                <AlertDialog open={showDeliverDialog} onOpenChange={setShowDeliverDialog}>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Mark Order as Delivered?</AlertDialogTitle>
                            <AlertDialogDescription>
                                Are you sure you want to mark this order as delivered? This will record the current date and time as the delivery date.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                                onClick={handleMarkDelivered}
                                className="bg-green-600 hover:bg-green-700 text-white"
                                disabled={isDelivering}
                            >
                                {isDelivering ? (
                                    <div className="flex items-center">
                                        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                                        Processing...
                                    </div>
                                ) : (
                                    "Mark as Delivered"
                                )}
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>

                {/* Payment Confirmation Dialog */}
                <AlertDialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Confirm Payment Received</AlertDialogTitle>
                            <AlertDialogDescription>
                                Mark this order as paid. For Cash on Delivery orders, confirm that payment has been received.
                            </AlertDialogDescription>
                        </AlertDialogHeader>

                        <div className="py-4">
                            <div className="flex items-center space-x-2 mb-4">
                                <Checkbox
                                    id="confirm-payment"
                                    checked={confirmPaymentReceived}
                                    onCheckedChange={(checked) => setConfirmPaymentReceived(checked === true)}
                                />
                                <label
                                    htmlFor="confirm-payment"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    I confirm that payment of {formatCurrency(order.totalPrice)} has been received
                                </label>
                            </div>

                            <div className="mb-4">
                                <label className="text-sm font-medium mb-1 block">Payment Note (Optional)</label>
                                <textarea
                                    className="w-full rounded-md border border-gray-300 p-2 text-sm"
                                    value={paymentNote}
                                    onChange={(e) => setPaymentNote(e.target.value)}
                                    placeholder="Add any notes about this payment"
                                    rows={3}
                                />
                            </div>

                            <div className="p-3 bg-blue-50 rounded-md text-sm text-blue-800">
                                <p>
                                    <strong>Note:</strong> Marking an order as paid will:
                                </p>
                                <ul className="list-disc list-inside mt-1 ml-2">
                                    <li>Update the order status to "Paid"</li>
                                    <li>Record the current date and time as payment date</li>
                                    <li>Enable generating a final invoice</li>
                                </ul>
                            </div>
                        </div>

                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                                onClick={markOrderAsPaid}
                                className="bg-blue-600 hover:bg-blue-700 text-white"
                                disabled={isProcessingPayment || !confirmPaymentReceived}
                            >
                                {isProcessingPayment ? (
                                    <div className="flex items-center">
                                        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                                        Processing...
                                    </div>
                                ) : (
                                    "Confirm Payment"
                                )}
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>
        </AdminLayout>
    );
};

export default AdminOrderDetail;