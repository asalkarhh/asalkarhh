import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CartItem } from '../types/cart';
import type { Product, ProductSize } from '../types/product';

const CART_STORAGE_KEY = 'asalkar-healthy-hub-cart';
const DELIVERY_CHARGE = 60;
const FREE_DELIVERY_THRESHOLD = 1499;

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  delivery: number;
  total: number;
  addItem: (product: Product, size: ProductSize, quantity?: number) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

const readInitialCart = (): CartItem[] => {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const stored = window.localStorage.getItem(CART_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as CartItem[]) : [];
  } catch {
    return [];
  }
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(readInitialCart);

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (product: Product, size: ProductSize, quantity = 1) => {
    const key = `${product.id}-${size.label}`;

    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.key === key);

      if (existingItem) {
        return currentItems.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [
        ...currentItems,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          marathiName: product.marathiName,
          image: product.image,
          size,
          quantity,
        },
      ];
    });
  };

  const updateQuantity = (key: string, quantity: number) => {
    setItems((currentItems) =>
      currentItems
        .map((item) =>
          item.key === key ? { ...item, quantity: Math.max(1, quantity) } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeItem = (key: string) => {
    setItems((currentItems) => currentItems.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setItems([]);
  };

  const value = useMemo(() => {
    const subtotal = items.reduce(
      (sum, item) => sum + item.size.price * item.quantity,
      0,
    );
    const delivery =
      subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE;
    const total = subtotal + delivery;
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    return {
      items,
      itemCount,
      subtotal,
      delivery,
      total,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside CartProvider');
  }

  return context;
};
