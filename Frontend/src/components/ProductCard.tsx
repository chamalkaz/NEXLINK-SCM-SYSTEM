import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  id: string;
  name: string;
  category: string;
  image: string;
  price: number;
  rating: number;
  inStock: boolean;
}

const ProductCard = ({ id, name, category, image, price, rating, inStock }: ProductCardProps) => {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation to product detail
    e.stopPropagation(); // Stop event propagation
    
    try {
      // Create a simplified product object to add to cart
      const product = {
        _id: id,
        name,
        image,
        price,
        countInStock: inStock ? 1 : 0, // Assume at least 1 in stock if inStock is true
        qty: 1,
      };
      
      if (!inStock) {
        toast({
          variant: "destructive",
          title: "Out of stock",
          description: "Sorry, this item is currently unavailable."
        });
        return;
      }
      
      addToCart(product, 1);
      
      toast({
        title: "Added to cart",
        description: `${name} has been added to your cart.`,
      });
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not add item to cart."
      });
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden flex flex-col">
      <div className="relative pt-[70%] bg-gray-100">
        <Link to={`/products/${id}`}>
          <img 
            src={image} 
            alt={name} 
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "https://via.placeholder.com/300?text=No+Image";
            }}
          />
        </Link>
        {!inStock && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-medium px-2 py-1 rounded">
            Out of Stock
          </div>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="text-sm text-tech-gray mb-1">{category}</div>
        <h3 className="font-medium text-tech-blue hover:text-tech-accent mb-2">
          <Link to={`/products/${id}`}>{name}</Link>
        </h3>
        
        <div className="flex items-center mb-3">
          {[...Array(5)].map((_, i) => (
            <svg 
              key={i} 
              className={`w-4 h-4 ${i < rating ? "text-yellow-400" : "text-gray-300"}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        
        <div className="mt-auto">
          <div className="flex items-baseline justify-between mb-3">
            <span className="font-bold text-lg text-tech-blue">
              LKR {price.toLocaleString()}
            </span>
            {inStock && (
              <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">
                In Stock
              </span>
            )}
          </div>
          
          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              size="sm"
              className="flex-1 border-tech-blue text-tech-blue hover:bg-tech-blue hover:text-white"
              asChild
            >
              <Link to={`/products/${id}`}>
                View Details
              </Link>
            </Button>
            <Button 
              size="sm"
              className="bg-tech-accent hover:bg-tech-accent/80 text-tech-blue"
              disabled={!inStock}
              onClick={handleAddToCart}
            >
              <ShoppingCart className="h-4 w-4 mr-1" />
              Add
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;