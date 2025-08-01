import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Settings,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface AdminLayoutProps {
  children: ReactNode;
}

const AdminLayout = ({ children }: AdminLayoutProps) => {
  const { user } = useAuth();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const navigation = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Products', href: '/admin/products', icon: Package },
    { name: 'Orders', href: '/admin/orders', icon: ShoppingCart },
    { name: 'Users', href: '/admin/users', icon: Users },
    // { name: 'Settings', href: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Use your existing Navbar */}
      <Navbar />

      {/* Admin Panel Area */}
      <div className="flex flex-1">
        {/* Mobile Sidebar */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="lg:hidden fixed bottom-4 left-4 z-40">
            <Button size="icon" className="rounded-full shadow-lg bg-tech-blue hover:bg-tech-navy">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 p-0">
            <div className="flex flex-col h-full">
              <div className="p-4 bg-tech-blue text-white">
                <div className="flex items-center justify-between mb-4">
                  <Link to="/admin/dashboard" className="text-xl font-bold">Admin Panel</Link>
                  <Button variant="ghost" size="icon" className="text-white hover:bg-tech-navy" onClick={() => setOpen(false)}>
                    <X className="h-5 w-5" />
                  </Button>
                </div>
                <div className="flex items-center space-x-3 mb-6">
                  <div className="h-10 w-10 bg-tech-navy rounded-full flex items-center justify-center text-white font-semibold">
                    {user?.name?.charAt(0).toUpperCase() || 'A'}
                  </div>
                  <div>
                    <p className="font-medium">{user?.name}</p>
                    <p className="text-xs opacity-80">{user?.email}</p>
                  </div>
                </div>
              </div>
              <nav className="flex-1 overflow-y-auto p-4">
                <ul className="space-y-2">
                  {navigation.map((item) => {
                    const isActive = location.pathname === item.href;
                    return (
                      <li key={item.name}>
                        <Link
                          to={item.href}
                          className={`flex items-center p-3 rounded-md transition-colors ${
                            isActive
                              ? 'bg-tech-blue/10 text-tech-blue font-medium'
                              : 'text-gray-700 hover:bg-gray-100'
                          }`}
                          onClick={() => setOpen(false)}
                        >
                          <item.icon className="h-5 w-5 mr-3" />
                          {item.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-8 pt-4 border-t border-gray-200">
                  <Button
                    variant="outline"
                    className="w-full"
                    asChild
                    onClick={() => setOpen(false)}
                  >
                    <Link to="/">Return to Store</Link>
                  </Button>
                </div>
              </nav>
            </div>
          </SheetContent>
        </Sheet>

        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex w-60 flex-col bg-white border-r">
          <div className="p-4 bg-tech-blue text-white">
            <Link to="/admin/dashboard" className="text-xl font-bold flex items-center justify-center">
              Admin Panel
            </Link>
          </div>
          <nav className="flex-1 py-6 px-3">
            <ul className="space-y-1">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className={`flex items-center px-3 py-2.5 rounded-md transition-colors ${
                        isActive
                          ? 'bg-tech-blue/10 text-tech-blue font-medium'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <item.icon className="h-5 w-5 mr-3" />
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 bg-gray-50 min-w-0 overflow-auto">
          {children}
        </main>
      </div>

      {/* Use your existing Footer */}
      <Footer />
    </div>
  );
};

export default AdminLayout;