import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { adminProductService } from "@/service/adminService";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BarChart,
  PackageSearch,
  ShoppingCart,
  Users,
  TrendingUp,
  AlertTriangle
} from "lucide-react";
import AdminLayout from "@/components/layouts/AdminLayout";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    users: 0,
    lowStock: 0,
    revenue: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        // In a real app, you'd have a dedicated endpoint for dashboard stats
        // For now, we'll use separate calls and aggregate the data
        const products = await adminProductService.getProducts();
        const orders = await adminProductService.getOrders(); // Passing 'all' to fetch all orders
        const users = await adminProductService.getUsers();

        // Calculate low stock items
        const lowStockItems = products.products.filter(
          product => product.countInStock < 5
        ).length;

        // Calculate revenue (from completed orders)
        const totalRevenue = orders
          .filter(order => order.isPaid)
          .reduce((sum, order) => sum + order.totalPrice, 0);

        setStats({
          products: products.total || products.products.length,
          orders: orders.length,
          users: users.length,
          lowStock: lowStockItems,
          revenue: totalRevenue
        });

        // Get recent orders
        setRecentOrders(orders.slice(0, 5));
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <AdminLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold text-tech-blue mb-6">Admin Dashboard</h1>

        {loading ? (
          <div className="flex justify-center p-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-tech-blue"></div>
          </div>
        ) : (
          <>
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Total Products</CardTitle>
                  <PackageSearch className="h-4 w-4 text-tech-blue" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.products}</div>
                  <p className="text-xs text-muted-foreground">
                    In your inventory
                  </p>
                </CardContent>
                <CardFooter className="pt-0">
                  <Button variant="link" asChild size="sm" className="p-0">
                    <Link to="/admin/products">Manage Products</Link>
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                  <ShoppingCart className="h-4 w-4 text-tech-blue" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.orders}</div>
                  <p className="text-xs text-muted-foreground">
                    All time orders
                  </p>
                </CardContent>
                <CardFooter className="pt-0">
                  <Button variant="link" asChild size="sm" className="p-0">
                    <Link to="/admin/orders">View Orders</Link>
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
                  <Users className="h-4 w-4 text-tech-blue" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.users}</div>
                  <p className="text-xs text-muted-foreground">
                    Registered users
                  </p>
                </CardContent>
                <CardFooter className="pt-0">
                  <Button variant="link" asChild size="sm" className="p-0">
                    <Link to="/admin/users">Manage Users</Link>
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                  <TrendingUp className="h-4 w-4 text-tech-blue" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">LKR {stats.revenue.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    From completed orders
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Low Stock Alert */}
            {stats.lowStock > 0 && (
              <Card className="mb-8 border-amber-300">
                <CardHeader className="flex flex-row items-center gap-3 bg-amber-50">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  <CardTitle>Low Stock Alert</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-amber-800">
                    You have <strong>{stats.lowStock}</strong> items with low stock (less than 5 units).
                  </p>
                  <Button variant="outline" className="mt-2" asChild>
                    <Link to="/admin/products">Check Inventory</Link>
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Recent Orders */}
            <div>
              <h2 className="text-xl font-bold text-tech-blue mb-4">Recent Orders</h2>
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-700">
                      <tr>
                        <th className="px-6 py-3 text-left">Order ID</th>
                        <th className="px-6 py-3 text-left">Customer</th>
                        <th className="px-6 py-3 text-left">Date</th>
                        <th className="px-6 py-3 text-left">Total</th>
                        <th className="px-6 py-3 text-left">Status</th>
                        <th className="px-6 py-3 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {recentOrders.length > 0 ? (
                        recentOrders.map((order) => (
                          <tr key={order._id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">{order._id}</td>
                            <td className="px-6 py-4 whitespace-nowrap">{order.user.name}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              {new Date(order.createdAt).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              LKR {order.totalPrice.toLocaleString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 py-1 rounded-full text-xs ${order.isPaid
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-yellow-100 text-yellow-800'
                                }`}>
                                {order.isPaid ? 'Paid' : 'Pending'}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-center">
                              <Button variant="outline" size="sm" asChild>
                                <Link to={`/admin/orders/${order._id}`}>View</Link>
                              </Button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                            No recent orders found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-4 text-right">
                <Button asChild variant="outline">
                  <Link to="/admin/orders">View All Orders</Link>
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </AdminLayout>

  );
};

export default AdminDashboard;