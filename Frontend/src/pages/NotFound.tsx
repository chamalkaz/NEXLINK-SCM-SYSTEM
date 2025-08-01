import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 flex items-center justify-center bg-gray-50 px-4">
        <div className="text-center max-w-md">
          <h1 className="text-9xl font-bold text-tech-blue mb-4">404</h1>
          <h2 className="text-2xl font-semibold mb-4 text-tech-gray">Page Not Found</h2>
          <p className="mb-8 text-gray-600">
            The page you are looking for doesn't exist or has been moved.
          </p>
          <Button asChild className="bg-tech-blue hover:bg-tech-navy">
            <Link to="/" className="inline-flex items-center">
              <Home className="mr-2 h-5 w-5" /> Return to Home
            </Link>
          </Button>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default NotFound;
