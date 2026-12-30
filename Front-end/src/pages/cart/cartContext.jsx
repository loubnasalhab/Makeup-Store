import { createContext, useState, useEffect} from "react";



/* eslint-disable  react-refresh/only-export-components*/
export const CartContext = createContext();



export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem("lglow_cart");
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);


 useEffect(() => {
    localStorage.setItem("lglow_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, quantity = 1, selectedOption = "") => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item._id === product._id && item.selectedOption === selectedOption
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].qty += quantity;
        return updated;
      }
      return [...prev, { ...product, qty: quantity, selectedOption }];
    });
    setIsCartOpen(true); // يفتح درج السلة تلقائياً عند الإضافة
  };

  const updateQty = (id, selectedOption, newQty) => {
    if (newQty < 1) return removeFromCart(id, selectedOption);
    setCartItems((prev) =>
      prev.map((item) =>
        item._id === id && item.selectedOption === selectedOption
          ? { ...item, qty: newQty }
          : item
      )
    );
  };

  const removeFromCart = (id, selectedOption) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item._id === id && item.selectedOption === selectedOption))
    );
  };

  const clearCart = () => setCartItems([]);

  const totalItems = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);









  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        totalItems,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

