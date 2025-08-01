import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, ShoppingCart } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { productService } from "@/service/productService";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";

// Define PC component categories
const componentCategories = [
  { id: "cpu", name: "CPU", productCategory: "Processors", required: true },
  { id: "motherboard", name: "Motherboard", productCategory: "Motherboards", required: true },
  { id: "ram", name: "Memory", productCategory: "Memory", required: true },
  { id: "gpu", name: "Graphics Card", productCategory: "Graphics Cards", required: true },
  { id: "storage", name: "Storage", productCategory: "Storage", required: true },
  { id: "case", name: "Case", productCategory: "Cases", required: true },
  { id: "psu", name: "Power Supply", productCategory: "Power Supplies", required: true }
];

const BuildPC = () => {
  // State for products by category
  const [productsByCategory, setProductsByCategory] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State for selected components
  const [selectedComponents, setSelectedComponents] = useState({
    cpu: null,
    motherboard: null,
    ram: null,
    gpu: null,
    storage: null,
    case: null,
    psu: null
  });

  // State for active component selection tab
  const [activeTab, setActiveTab] = useState("cpu");

  const { addToCart, itemsPrice } = useCart();
  const { toast } = useToast();

  // Fetch products for each category when component mounts
  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        setLoading(true);
        const tempProducts = {};
        
        for (const category of componentCategories) {
          const data = await productService.getProducts({
            category: category.productCategory
          });
          tempProducts[category.id] = data.products;
        }
        
        setProductsByCategory(tempProducts);
        setError(null);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Failed to load products for PC building. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchAllProducts();
  }, []);
  
  // Calculate total price of selected components for display
  const selectedComponentsTotal = Object.values(selectedComponents)
    .filter(Boolean)
    .reduce((total, component) => total + Number(component.price || 0), 0);
  
  // Count selected components
  const selectedCount = Object.values(selectedComponents).filter(Boolean).length;
  
  // Function to select a component
  const selectComponent = (componentId, product) => {
    setSelectedComponents(prev => ({
      ...prev,
      [componentId]: product
    }));
    
    // Find next unconfigured component and switch to it
    const componentIds = componentCategories.map(cat => cat.id);
    const currentIndex = componentIds.indexOf(componentId);
    
    if (currentIndex < componentIds.length - 1) {
      setActiveTab(componentIds[currentIndex + 1]);
    }
  };

  // Function to handle adding a product to cart AND selecting it for build
  const handleAddToCartAndSelect = (product, componentId) => {
    if (!product) return;
    
    try {
      // Add to cart
      addToCart(product, 1);
      
      // Select component for build total
      selectComponent(componentId, product);
      
      toast({
        title: "Product added to cart and build",
        description: `${product.name} has been added to your cart and selected for your build.`,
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

  // Function to handle adding all selected components to cart
  const handleAddAllToCart = () => {
    const selectedItems = Object.values(selectedComponents).filter(Boolean);
    
    if (selectedItems.length === 0) {
      toast({
        variant: "destructive",
        title: "No components selected",
        description: "Please select components before adding to cart."
      });
      return;
    }

    let addedCount = 0;

    // Add each selected component to cart (same logic as individual cart items)
    selectedItems.forEach(component => {
      try {
        addToCart(component, 1);
        addedCount++;
      } catch (error) {
        console.error('Error adding component to cart:', error);
      }
    });

    // Show success toast with total
    if (addedCount > 0) {
      toast({
        title: "Components added to cart",
        description: `${addedCount} components (LKR ${selectedComponentsTotal.toLocaleString()}) have been added to your cart.`
      });
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to add components to cart. Please try again."
      });
    }
  };

  // Check if the build is complete
  const isBuildComplete = Object.values(selectedComponents).every(component => component !== null);

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 flex items-center justify-center py-8 bg-gray-50">
          <div className="text-center">
            <div className="animate-spin inline-block h-12 w-12 border-t-2 border-b-2 border-tech-blue rounded-full mb-4"></div>
            <p className="text-tech-gray">Loading products...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 py-16 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl font-bold text-tech-blue mb-4">Error Loading Products</h1>
            <p className="text-tech-gray mb-8">{error}</p>
            <Button 
              className="bg-tech-blue hover:bg-tech-navy"
              onClick={() => window.location.reload()}
            >
              Try Again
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

      <main className="flex-1 py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-tech-blue mb-1">Build Your PC</h1>
              <p className="text-tech-gray">Select components for your custom PC build</p>
            </div>
            
            {/* Selected components counter and total price display */}
            <div className="mt-4 md:mt-0 bg-white shadow-sm rounded-lg p-3 flex items-center">
              <div className="mr-4">
                <p className="text-sm text-gray-500">Components</p>
                <p className="text-lg font-bold text-tech-blue">{selectedCount} / {componentCategories.length}</p>
              </div>
              <Separator orientation="vertical" className="h-10 mx-2" />
              <div className="mx-4">
                <p className="text-sm text-gray-500">Build Total</p>
                <p className="text-xl font-bold text-tech-blue">
                  LKR {selectedComponentsTotal.toLocaleString()}
                </p>
              </div>
              <Button
                size="sm"
                className="bg-tech-blue hover:bg-tech-navy"
                disabled={selectedCount === 0}
                onClick={handleAddAllToCart}
              >
                <ShoppingCart className="h-4 w-4 mr-1" />
                Add All to Cart
              </Button>
            </div>
          </div>
          
          <Card>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid grid-cols-4 md:grid-cols-7 h-auto bg-gray-100 p-1 overflow-x-auto">
                {componentCategories.map((category) => (
                  <TabsTrigger 
                    key={category.id} 
                    value={category.id}
                    className={`text-xs md:text-sm ${selectedComponents[category.id] 
                      ? 'data-[state=active]:bg-tech-accent data-[state=active]:text-tech-blue' 
                      : 'data-[state=active]:bg-tech-blue data-[state=active]:text-white'
                    }`}
                  >
                    {selectedComponents[category.id] && (
                      <CheckCircle className="h-3 w-3 mr-1 md:mr-2" />
                    )}
                    {category.name}
                  </TabsTrigger>
                ))}
              </TabsList>
                  
              {componentCategories.map((category) => (
                <TabsContent key={category.id} value={category.id} className="p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold text-tech-blue">
                      Select a {category.name}
                    </h2>
                    
                    {selectedComponents[category.id] && (
                      <div className="flex items-center">
                        <p className="text-sm mr-2">
                          Selected: <span className="font-medium text-tech-blue">{selectedComponents[category.id].name}</span>
                        </p>
                      </div>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 gap-4">
                    {productsByCategory[category.id]?.map((product) => (
                      <Card
                        key={product._id}
                        className={`${
                          selectedComponents[category.id]?._id === product._id
                            ? "border-2 border-tech-accent"
                            : "border hover:border-gray-300"
                        }`}
                      >
                        <CardContent className="p-0">
                          <div className="flex flex-col sm:flex-row items-center p-4">
                            <div className="w-full sm:w-24 h-48 sm:h-24 bg-gray-100 rounded-md overflow-hidden mb-4 sm:mb-0 sm:mr-4">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement;
                                  target.src = "https://via.placeholder.com/150?text=No+Image";
                                }}
                              />
                            </div>
                            <div className="flex-grow text-center sm:text-left">
                              <h3 className="font-medium text-tech-blue mb-1">
                                {product.name}
                              </h3>
                              <p className="text-sm text-gray-600 mb-2">
                                {product.specs && 
                                  Object.entries(product.specs)
                                    .slice(0, 2)
                                    .map(([key, value]) => `${key}: ${value}`)
                                    .join(" • ")}
                              </p>
                              <div className="font-bold text-tech-blue">
                                LKR {(Number(product.price) || 0).toLocaleString()}
                              </div>
                            </div>
                            <div className="mt-4 sm:mt-0 sm:ml-4">
                              <Button
                                size="sm"
                                className={`${
                                  selectedComponents[category.id]?._id === product._id
                                    ? "bg-tech-accent hover:bg-tech-accent/90 text-tech-blue"
                                    : "bg-tech-blue hover:bg-tech-navy"
                                }`}
                                onClick={() => handleAddToCartAndSelect(product, category.id)}
                                disabled={product.countInStock <= 0}
                              >
                                {selectedComponents[category.id]?._id === product._id ? (
                                  <>
                                    <CheckCircle className="h-4 w-4 mr-1" />
                                    Selected - Add More
                                  </>
                                ) : (
                                  <>
                                    <ShoppingCart className="h-4 w-4 mr-1" />
                                    Add to Cart
                                  </>
                                )}
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}

                    {productsByCategory[category.id]?.length === 0 && (
                      <div className="text-center py-8 bg-gray-50 rounded-lg">
                        <p className="text-gray-500">No products available in this category.</p>
                      </div>
                    )}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BuildPC;