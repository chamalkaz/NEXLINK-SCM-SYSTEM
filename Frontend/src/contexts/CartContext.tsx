import React, { createContext, useContext, useState, useEffect } from 'react';

interface CartItem {
  _id: string;
  name: string;
  image: string;
  price: number;
  countInStock: number;
  qty: number;
}

interface Product {
  _id: string;
  name: string;
  image: string;
  price: number;
  countInStock: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, qty: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  clearCart: () => void;
  itemsPrice: number;
  taxPrice: number;
  shippingPrice: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  
  // Calculate prices
  const itemsPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.qty, 0
  );
  const taxPrice = Math.round(0.15 * itemsPrice);
  const shippingPrice = itemsPrice > 100000 ? 0 : 1500;
  const totalPrice = itemsPrice + taxPrice + shippingPrice;

  useEffect(() => {
    const storedCartItems = localStorage.getItem('cartItems');
    if (storedCartItems) {
      setCartItems(JSON.parse(storedCartItems));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product: Product, qty: number) => {
    const existingItem = cartItems.find(item => item._id === product._id);
    
    if (existingItem) {
      setCartItems(
        cartItems.map(item =>
          item._id === product._id
            ? { ...item, qty: Math.min(item.qty + qty, item.countInStock) }
            : item
        )
      );
    } else {
      setCartItems([
        ...cartItems,
        {
          _id: product._id,
          name: product.name,
          image: product.image,
          price: product.price,
          countInStock: product.countInStock,
          qty,
        },
      ]);
    }
  };

  const removeFromCart = (id: string) => {
    setCartItems(cartItems.filter(item => item._id !== id));
  };

  const updateQuantity = (id: string, qty: number) => {
    setCartItems(
      cartItems.map(item =>
        item._id === id ? { ...item, qty } : item
      )
    );
    
    // If you're storing cart in localStorage, update it
    localStorage.setItem(
      'cartItems', 
      JSON.stringify(
        cartItems.map((item) => 
          item._id === id 
            ? { ...item, qty } 
            : item
        )
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};