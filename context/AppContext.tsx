import React, { createContext, ReactNode, useState } from "react";

// 1. Define strict TypeScript interfaces for your data structures
export interface MenuItem {
  id: number;
  name: string;
  category: string;
  price: number;
  desc: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  table: string;
  items: CartItem[];
  status: "Pending" | "Preparing" | "Ready";
}

// 2. Define the shape of the Context so consumers know exactly what is available
interface AppContextType {
  currentScreen: string;
  setCurrentScreen: (screen: string) => void;
  selectedRole: string | null;
  setSelectedRole: (role: string | null) => void;
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  addToCart: (item: MenuItem) => void;
  updateQuantity: (id: number, amount: number) => void;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
}

// 3. Provide an explicit default argument (undefined here, handled safely by our hook or consumers)
export const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode; // Eliminates the implicit 'any' on children error
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState<string>("role-selection");
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  // Explicitly typing state hooks prevents TypeScript from assigning the 'never[]' fallback array type
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  // Fixed 'item' any type by attaching the MenuItem interface
  const addToCart = (item: MenuItem) => {
    setCart((prevCart) => {
      const existing = prevCart.find((i) => i.id === item.id);
      if (existing) {
        return prevCart.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  // Fixed 'id' and 'amount' explicit types
  const updateQuantity = (id: number, amount: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + amount } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        setCurrentScreen,
        selectedRole,
        setSelectedRole,
        cart,
        setCart,
        addToCart,
        updateQuantity,
        orders,
        setOrders,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// Custom helper hook for clean importing across your application screens
export const useApp = () => {
  const context = React.useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
