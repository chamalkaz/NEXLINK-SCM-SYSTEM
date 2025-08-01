import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ShoppingCart, Star, Info } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProductCard from "@/components/ProductCard";
import { productService } from "@/service/productService";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const { addToCart } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const data = await productService.getProductById(id);
        setProduct(data);

        // Fetch similar products
        const similarData = await productService.getProductsByCategory(data.category);
        const filteredSimilar = similarData.filter(p => p._id !== data._id).slice(0, 4);
        setSimilarProducts(filteredSimilar);

        setError(null);
      } catch (err) {
        console.error("Error fetching product:", err);
        setError("Failed to load product details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;

    try {
      addToCart(product, 1);

      toast({
        title: "Product added to cart",
        description: `${product.name} has been added to your cart.`,
      });
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not add item to cart. Please try again."
      });
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 flex items-center justify-center py-16">
          <div className="animate-spin h-12 w-12 border-t-2 border-b-2 border-tech-blue rounded-full"></div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl font-bold text-tech-blue mb-4">Product Not Found</h1>
            <p className="text-tech-gray mb-8">
              {error || "The product you are looking for does not exist or has been removed."}
            </p>
            <Button asChild>
              <Link to="/products">Browse All Products</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="mb-6">
            <Link
              to="/products"
              className="text-tech-blue hover:text-tech-accent inline-flex items-center"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to Products
            </Link>
          </div>

          {/* Product Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Product Image */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 object-contain p-4"
              />
            </div>

            {/* Product Details */}
            <div>
              <div className="mb-2">
                <span className="text-sm font-medium text-gray-500">
                  {product.category} {product.subcategory && `/ ${product.subcategory}`}
                </span>
              </div>
              <h1 className="text-3xl font-bold text-tech-blue mb-2">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      fill={i < Math.floor(product.rating || 0) ? "currentColor" : "none"}
                      className={`h-5 w-5 ${i < Math.floor(product.rating || 0) ? "text-yellow-400" : "text-gray-300"}`}
                    />
                  ))}
                </div>
                <span className="ml-2 text-sm text-tech-gray">
                  {(product.rating || 0).toFixed(1)} Rating
                </span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <span className="text-3xl font-bold text-tech-blue">
                  LKR {product.price.toLocaleString()}
                </span>
                {product.countInStock <= 0 && (
                  <div className="inline-flex items-center ml-4 bg-red-100 text-red-700 px-2 py-1 rounded text-sm">
                    <Info className="h-4 w-4 mr-1" />
                    Out of Stock
                  </div>
                )}
              </div>

              {/* Description */}
              <div className="text-gray-700 mb-6">
                {product.description.split('\n').map((paragraph, index) => (
                  <p key={index} className="mb-2">{paragraph}</p>
                ))}
              </div>

              {/* Key Specs */}
              {product.specs && Object.keys(product.specs).length > 0 && (
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h3 className="font-semibold text-tech-blue mb-2">Key Specifications</h3>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                    {Object.entries(product.specs).slice(0, 6).map(([key, value]) => (
                      <div key={key} className="flex justify-between">
                        <span className="text-sm text-gray-500">{key}:</span>
                        <span className="text-sm font-medium">{String(value)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Add to Cart */}
              <div className="mt-8 flex gap-4">
                <Button
                  className="bg-tech-blue hover:bg-tech-navy flex-1"
                  disabled={product.countInStock <= 0}
                  onClick={handleAddToCart}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Add to Cart
                </Button>
                <Button
                  variant="outline"
                  className="border-tech-blue text-tech-blue hover:bg-tech-blue hover:text-white"
                  asChild
                >
                  <Link to="/build-pc">
                    Add to PC Build
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-lg shadow-md mb-12">
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="w-full border-b justify-start">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="specifications">Specifications</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="p-6">
                <h2 className="text-xl font-bold text-tech-blue mb-4">Product Overview</h2>
                <div className="text-gray-700">
                  {product.description.split('\n').map((paragraph, index) => (
                    <p key={index} className="mb-2">{paragraph}</p>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="specifications" className="p-6">
                <h2 className="text-xl font-bold text-tech-blue mb-4">Technical Specifications</h2>
                {product.specs && Object.keys(product.specs).length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {Object.entries(product.specs).map(([key, value]) => (
                      <div key={key} className="flex justify-between border-b pb-2">
                        <span className="font-medium">{key}:</span>
                        <span>{String(value)}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No specifications available for this product.</p>
                )}
              </TabsContent>

              <TabsContent value="reviews" className="p-6">
                <h2 className="text-xl font-bold text-tech-blue mb-4">Customer Reviews</h2>
                <div className="flex items-center mb-6">
                  <span className="text-4xl font-bold text-tech-blue mr-4">
                    {(product.rating || 0).toFixed(1)}
                  </span>
                  <div>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          fill={i < Math.floor(product.rating || 0) ? "currentColor" : "none"}
                          className={`h-5 w-5 ${i < Math.floor(product.rating || 0) ? "text-yellow-400" : "text-gray-300"}`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">Based on customer reviews</span>
                  </div>
                </div>

                {/* Reviews */}
                {product.reviews && product.reviews.length > 0 ? (
                  <div className="space-y-4">
                    {product.reviews.map((review) => (
                      <div key={review._id} className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex justify-between mb-2">
                          <div className="font-medium">{review.name}</div>
                          <div className="text-gray-500 text-sm">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                        <div className="flex mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              fill={i < review.rating ? "currentColor" : "none"}
                              className={`h-4 w-4 ${i < review.rating ? "text-yellow-400" : "text-gray-300"}`}
                            />
                          ))}
                        </div>
                        <p className="text-gray-700">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-gray-50 rounded-lg p-8 text-center">
                    <p className="text-gray-600">No reviews yet. Be the first to review this product.</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>

          {/* Similar Products */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-tech-blue mb-6">Similar Products</h2>
            {similarProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {similarProducts.map((product) => (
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
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No similar products found.</p>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;