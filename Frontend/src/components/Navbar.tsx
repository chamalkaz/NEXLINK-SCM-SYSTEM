import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Computer, ShoppingCart, User, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout, isAuthenticated, isAdmin } = useAuth();

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <Computer className="h-8 w-8 text-tech-accent" />
          <span className="font-bold text-xl text-tech-blue">Nexlink</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          <Link to="/" className="text-tech-blue hover:text-tech-accent font-medium transition-colors">
            Home
          </Link>
          <Link to="/products" className="text-tech-blue hover:text-tech-accent font-medium transition-colors">
            Products
          </Link>
          <Link to="/build-pc" className="text-tech-blue hover:text-tech-accent font-medium transition-colors">
            Build PC
          </Link>
          <Link to="/about" className="text-tech-blue hover:text-tech-accent font-medium transition-colors">
            About
          </Link>
          <Link to="/contact" className="text-tech-blue hover:text-tech-accent font-medium transition-colors">
            Contact
          </Link>
        </nav>

        {/* Desktop User Controls */}
        <div className="hidden md:flex items-center space-x-4">
          {/* Only show cart icon for non-admin users */}
          {(!isAuthenticated || (isAuthenticated && !isAdmin)) && (
            <Link to="/cart" className="text-tech-blue hover:text-tech-accent transition-colors">
              <ShoppingCart className="h-6 w-6" />
            </Link>
          )}
          
          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                  <User className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuLabel className="font-normal text-sm text-muted-foreground">
                  {user?.name}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/profile">Profile</Link>
                </DropdownMenuItem>
                
                {/* Only show "My Orders" for regular users, not for admins */}
                {!isAdmin && (
                  <DropdownMenuItem asChild>
                    <Link to="/orders">My Orders</Link>
                  </DropdownMenuItem>
                )}
                
                {isAdmin && (
                  <DropdownMenuItem asChild>
                    <Link to="/admin/dashboard">Admin Dashboard</Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild className="bg-tech-blue hover:bg-tech-navy">
              <Link to="/login">Login</Link>
            </Button>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-tech-blue"
          onClick={toggleMobileMenu}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden py-4 px-4 bg-white border-t">
          <nav className="flex flex-col space-y-4">
            <Link
              to="/"
              className="text-tech-blue hover:text-tech-accent font-medium transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/products"
              className="text-tech-blue hover:text-tech-accent font-medium transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Products
            </Link>
            <Link
              to="/build-pc"
              className="text-tech-blue hover:text-tech-accent font-medium transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Build PC
            </Link>
            <Link
              to="/about"
              className="text-tech-blue hover:text-tech-accent font-medium transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-tech-blue hover:text-tech-accent font-medium transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            
            {isAuthenticated ? (
              <>
                <Link
                  to="/profile"
                  className="text-tech-blue hover:text-tech-accent font-medium transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  My Profile
                </Link>
                
                {/* Only show "My Orders" for regular users, not for admins */}
                {!isAdmin && (
                  <>
                    <Link
                      to="/orders"
                      className="text-tech-blue hover:text-tech-accent font-medium transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      My Orders
                    </Link>
                    <Link
                      to="/cart"
                      className="text-tech-blue hover:text-tech-accent font-medium transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      My Cart
                    </Link>
                  </>
                )}
                
                {isAdmin && (
                  <Link
                    to="/admin/dashboard"
                    className="text-tech-blue hover:text-tech-accent font-medium transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Admin Dashboard
                  </Link>
                )}
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-red-600 font-medium transition-colors flex items-center"
                >
                  <LogOut className="mr-2 h-4 w-4" /> Logout
                </button>
              </>
            ) : (
              <div className="flex flex-col space-y-2">
                {/* For non-logged in users, show cart link */}
                <Link
                  to="/cart"
                  className="text-tech-blue hover:text-tech-accent font-medium transition-colors flex items-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" /> Cart
                </Link>
                <Button asChild className="bg-tech-blue hover:bg-tech-navy">
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                    Login
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/register" onClick={() => setMobileMenuOpen(false)}>
                    Register
                  </Link>
                </Button>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;