import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Cpu, Monitor, HardDrive, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { productService } from "@/service/productService";

const Index = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchFeaturedProducts = async () => {
    try {
      setLoading(true);
      // You can modify this approach based on your API:
      // Option 1: If your API has a dedicated endpoint for featured products
      // const data = await productService.getFeaturedProducts();
      
      // Option 2: If you need to fetch all products and filter on the client side
      const data = await productService.getProducts({ pageSize: 8 });
      
      // Take the first 4 products as featured products (or you can add a 'featured' flag in your backend)
      setFeaturedProducts(data.products.slice(0, 4));
      setError(null);
    } catch (err) {
      console.error("Error fetching featured products:", err);
      setError("Failed to load featured products. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-tech-blue text-white py-20 px-4">
        <div className="container mx-auto flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Build Your <span className="text-tech-accent">Dream PC</span> with Lanka's Top Components
            </h1>
            <p className="text-xl mb-8 text-gray-300 max-w-lg">
              Experience seamless PC building with our user-friendly interface and premium components sourced from trusted suppliers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                asChild
                className="bg-tech-accent hover:bg-tech-accent/80 text-tech-blue font-semibold text-lg px-8 py-6"
              >
                <Link to="/build-pc">
                  Build My PC
                </Link>
              </Button>
              <Button 
                asChild 
                className="bg-tech-accent hover:bg-tech-accent/80 text-tech-blue font-semibold text-lg px-8 py-6"
              >
                <Link to="/products">
                  Browse Products
                </Link>
              </Button>
            </div>
          </div>
          <div className="md:w-1/2">
            <img 
              src="https://www.gdgtme.com/wp-content/uploads/2025/02/12-Essentials-to-build-the-best-Gaming-PC-Setup-1200x600.webp" 
              alt="PC Building" 
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-tech-blue">Featured Products</h2>
            <Link to="/products" className="text-tech-blue hover:text-tech-accent flex items-center">
              View All Products <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          
          {/* Loading State */}
          {loading && (
            <div className="flex justify-center py-12">
              <div className="animate-spin h-8 w-8 border-t-2 border-b-2 border-tech-blue rounded-full"></div>
            </div>
          )}
          
          {/* Error State */}
          {error && (
            <div className="text-center py-8">
              <p className="text-red-500 mb-4">{error}</p>
              <Button 
                onClick={() => fetchFeaturedProducts()}
                className="bg-tech-blue text-white px-4 py-2 rounded-lg"
              >
                Try Again
              </Button>
            </div>
          )}
          
          {/* Products Grid */}
          {!loading && !error && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.length > 0 ? (
                featuredProducts.map((product) => (
                  <ProductCard
                    key={product._id}
                    id={product._id}
                    name={product.name}
                    category={product.category}
                    image={product.image}
                    price={product.price}
                    rating={product.rating || 0}
                    inStock={product.countInStock > 0}
                  />
                ))
              ) : (
                <div className="col-span-4 text-center py-8">
                  <p className="text-gray-500">No featured products found.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-tech-blue mb-8 text-center">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Link 
              to="/products?category=processors" 
              className="flex flex-col items-center bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="bg-tech-blue/10 p-4 rounded-full mb-4">
                <Cpu className="h-10 w-10 text-tech-blue" />
              </div>
              <h3 className="text-xl font-semibold text-tech-blue">Processors</h3>
              <p className="text-tech-gray text-center mt-2">
                AMD and Intel processors for every need
              </p>
            </Link>
            
            <Link 
              to="/products?category=motherboards" 
              className="flex flex-col items-center bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="bg-tech-blue/10 p-4 rounded-full mb-4">
                <Package className="h-10 w-10 text-tech-blue" />
              </div>
              <h3 className="text-xl font-semibold text-tech-blue">Motherboards</h3>
              <p className="text-tech-gray text-center mt-2">
                A range of motherboards for your PC build
              </p>
            </Link>

            <Link 
              to="/products?category=graphics-cards" 
              className="flex flex-col items-center bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="bg-tech-blue/10 p-4 rounded-full mb-4">
                <Monitor className="h-10 w-10 text-tech-blue" />
              </div>
              <h3 className="text-xl font-semibold text-tech-blue">Graphics Cards</h3>
              <p className="text-tech-gray text-center mt-2">
                High-performance GPUs for gaming and work
              </p>
            </Link>

            <Link 
              to="/products?category=storage" 
              className="flex flex-col items-center bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="bg-tech-blue/10 p-4 rounded-full mb-4">
                <HardDrive className="h-10 w-10 text-tech-blue" />
              </div>
              <h3 className="text-xl font-semibold text-tech-blue">Storage</h3>
              <p className="text-tech-gray text-center mt-2">
                SSDs and HDDs for faster system performance
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-tech-blue mb-2 text-center">Why Choose Nexlink</h2>
          <p className="text-tech-gray text-center mb-12 max-w-2xl mx-auto">
            We're dedicated to providing the best PC building experience in Sri Lanka
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow">
              <div className="bg-tech-accent/20 h-12 w-12 rounded-full flex items-center justify-center mb-4">
                <Check className="h-6 w-6 text-tech-accent" />
              </div>
              <h3 className="text-xl font-semibold text-tech-blue mb-3">Quality Components</h3>
              <p className="text-tech-gray">
                All our products are sourced from authorized distributors with full warranty coverage.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow">
              <div className="bg-tech-accent/20 h-12 w-12 rounded-full flex items-center justify-center mb-4">
                <Check className="h-6 w-6 text-tech-accent" />
              </div>
              <h3 className="text-xl font-semibold text-tech-blue mb-3">Expert Support</h3>
              <p className="text-tech-gray">
                Our team of PC building experts is always ready to assist you with any questions.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow">
              <div className="bg-tech-accent/20 h-12 w-12 rounded-full flex items-center justify-center mb-4">
                <Check className="h-6 w-6 text-tech-accent" />
              </div>
              <h3 className="text-xl font-semibold text-tech-blue mb-3">Island-wide Delivery</h3>
              <p className="text-tech-gray">
                Fast and secure delivery to anywhere in Sri Lanka with tracking available.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-tech-blue text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Build Your Dream PC?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Use our PC Builder tool to create a custom PC that perfectly matches your requirements and budget.
          </p>
          <Button 
            asChild
            className="bg-tech-accent hover:bg-tech-accent/80 text-tech-blue font-semibold text-lg px-8 py-6"
          >
            <Link to="/build-pc">
              Start Building Now
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;