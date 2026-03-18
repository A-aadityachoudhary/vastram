import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

// Get the cart key specific to the logged-in user
const getCartKey = () => {
  try {
    const user = JSON.parse(localStorage.getItem('vastram_user') || 'null');
    return user?._id ? `vastram_cart_${user._id}` : 'vastram_cart_guest';
  } catch {
    return 'vastram_cart_guest';
  }
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const stored = localStorage.getItem(getCartKey());
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Re-load the correct user's cart whenever the logged-in user changes
  useEffect(() => {
    const handleStorageChange = () => {
      try {
        const stored = localStorage.getItem(getCartKey());
        setCart(stored ? JSON.parse(stored) : []);
      } catch {
        setCart([]);
      }
    };
    window.addEventListener('vastram_auth_change', handleStorageChange);
    return () => window.removeEventListener('vastram_auth_change', handleStorageChange);
  }, []);

  useEffect(() => {
    localStorage.setItem(getCartKey(), JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item._id === product._id);
      if (existing) {
        return prev.map(item =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item._id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return removeFromCart(productId);
    setCart(prev =>
      prev.map(item => item._id === productId ? { ...item, quantity } : item)
    );
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
