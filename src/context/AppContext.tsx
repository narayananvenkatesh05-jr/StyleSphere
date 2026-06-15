import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, UserProfile, StylistMessage } from '../types';
import { products } from '../data/fashionData';

interface AppContextType {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedSubCategory: string | null;
  setSelectedSubCategory: (sub: string | null) => void;
  selectedBrand: string | null;
  setSelectedBrand: (brand: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  cart: CartItem[];
  addToCart: (product: Product, size?: string, color?: string) => void;
  removeFromCart: (productId: string, size?: string, color?: string) => void;
  updateCartQuantity: (productId: string, quantity: number, size?: string, color?: string) => void;
  clearCart: () => void;
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  moveToCart: (product: Product, size?: string, color?: string) => void;
  orders: Order[];
  placeOrder: (shippingAddress: any, paymentMethod: string) => Order;
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  appliedCoupon: { code: string; discountPercent: number; description: string } | null;
  applyCouponCode: (code: string) => { success: boolean; message: string };
  removeCouponCode: () => void;
  aiMessages: StylistMessage[];
  askStylist: (p: string) => Promise<void>;
  aiLoading: boolean;
  availableCoupons: { code: string; discountPercent: number; description: string }[];
  currentOrderTracking: Order | null;
  setCurrentOrderTracking: (order: Order | null) => void;
  bgOpacity: number;
  setBgOpacity: (opacity: number) => void;
  bgEnabled: boolean;
  setBgEnabled: (enabled: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation & Filtering State
  const [activeTab, setActiveTabState] = useState(() => {
    const hash = window.location.hash.replace('#', '');
    return hash || 'home';
  });
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Cart State (Persisted)
  const [cart, setCart] = useState<CartItem[]>(() => {
    const stored = localStorage.getItem('stylesphere_cart');
    return stored ? JSON.parse(stored) : [];
  });

  // Wishlist State (Persisted)
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const stored = localStorage.getItem('stylesphere_wishlist');
    return stored ? JSON.parse(stored) : [];
  });

  // Orders State (Persisted)
  const [orders, setOrders] = useState<Order[]>(() => {
    const stored = localStorage.getItem('stylesphere_orders');
    return stored ? JSON.parse(stored) : [];
  });

  // Order Tracking State
  const [currentOrderTracking, setCurrentOrderTracking] = useState<Order | null>(null);

  // Background Custom Image state
  const [bgOpacity, setBgOpacity] = useState<number>(() => {
    const stored = localStorage.getItem('stylesphere_bg_opacity');
    return stored ? Number(stored) : 0.15;
  });

  const [bgEnabled, setBgEnabled] = useState<boolean>(() => {
    const stored = localStorage.getItem('stylesphere_bg_enabled');
    return stored ? stored === 'true' : true;
  });

  // Preference / Theme (Persisted)
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const stored = localStorage.getItem('stylesphere_dark');
    return stored ? JSON.parse(stored) === 'true' : false;
  });

  // User Profile State (Persisted)
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const stored = localStorage.getItem('stylesphere_user');
    if (stored) return JSON.parse(stored);
    
    return {
      name: 'Princess Madhu Varshini',
      email: 'madhuvarshinivenkatesh@gmail.com',
      phone: '+91 98765 43210',
      addresses: [
        {
          id: 'addr1',
          fullName: 'Madhu Varshini',
          tag: 'Home',
          addressLine: 'Villa Lavender, 7th Luxury Lane, Jubilee Hills',
          city: 'Hyderabad',
          state: 'Telangana',
          postalCode: '500033',
          phone: '+91 98765 43210',
          isDefault: true
        },
        {
          id: 'addr2',
          fullName: 'Madhu Varshini',
          tag: 'Work',
          addressLine: 'The Roseate Tech Hub, Silicon Boulevard, Outer Ring Road',
          city: 'Bengaluru',
          state: 'Karnataka',
          postalCode: '560103',
          phone: '+91 98765 43210'
        }
      ],
      savedCards: [
        {
          id: 'card1',
          cardType: 'Visa Infinite',
          cardNumber: '•••• •••• •••• 8899',
          cardHolder: 'MADHU VARSHINI V',
          expiryDate: '12/30'
        }
      ]
    };
  });

  // Coupon State
  const [availableCoupons] = useState([
    { code: 'SPHERE10', discountPercent: 10, description: '10% OFF sitewide on luxury pieces' },
    { code: 'BOUTIQUE20', discountPercent: 20, description: '20% OFF on all Instagram Store curations' },
    { code: 'ROYALTY', discountPercent: 25, description: 'Special 25% OFF for supreme luxury style lovers' }
  ]);
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountPercent: number; description: string } | null>(null);

  // AI Stylist Chat History (Persisted)
  const [aiMessages, setAiMessages] = useState<StylistMessage[]>(() => {
    const stored = localStorage.getItem('stylesphere_ai_messages');
    if (stored) return JSON.parse(stored);
    return [
      {
        id: 'msg1',
        sender: 'stylist',
        text: 'Bonjour beautiful! ✨ I am your personalized StyleSphere AI Stylist Assistant. What elegant occasion are we styling for today? Ask me anything about Indian ethnics, runway couture, Western trends, or beauty pairings!'
      }
    ];
  });
  const [aiLoading, setAiLoading] = useState(false);

  // Sync Hash Navigation
  const setActiveTab = (tab: string) => {
    setActiveTabState(tab);
    window.location.hash = tab;
    // Auto-scroll to top of screen
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        setActiveTabState(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Sync Local Storage
  useEffect(() => {
    localStorage.setItem('stylesphere_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('stylesphere_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('stylesphere_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('stylesphere_user', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('stylesphere_dark', String(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('stylesphere_ai_messages', JSON.stringify(aiMessages));
  }, [aiMessages]);

  useEffect(() => {
    localStorage.setItem('stylesphere_bg_opacity', String(bgOpacity));
  }, [bgOpacity]);

  useEffect(() => {
    localStorage.setItem('stylesphere_bg_enabled', String(bgEnabled));
  }, [bgEnabled]);

  // Cart Functions
  const addToCart = (product: Product, size?: string, color?: string) => {
    setCart((prev) => {
      const selectedSize = size || (product.sizes && product.sizes.length > 0 ? product.sizes[0] : undefined);
      const selectedColor = color || (product.colors && product.colors.length > 0 ? product.colors[0] : undefined);
      
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === selectedSize &&
          item.selectedColor === selectedColor
      );

      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx] = {
          ...next[existingIdx],
          quantity: next[existingIdx].quantity + 1,
        };
        return next;
      }

      return [...prev, { product, quantity: 1, selectedSize, selectedColor }];
    });
  };

  const removeFromCart = (productId: string, size?: string, color?: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedSize === size &&
            item.selectedColor === color
          )
      )
    );
  };

  const updateCartQuantity = (productId: string, quantity: number, size?: string, color?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, color);
      return;
    }
    setCart((prev) => {
      return prev.map((item) => {
        if (
          item.product.id === productId &&
          item.selectedSize === size &&
          item.selectedColor === color
        ) {
          return { ...item, quantity };
        }
        return item;
      });
    });
  };

  const clearCart = () => setCart([]);

  // Wishlist Functions
  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  const moveToCart = (product: Product, size?: string, color?: string) => {
    toggleWishlist(product);
    addToCart(product, size, color);
  };

  // Checkout and Order placement
  const placeOrder = (shippingAddress: any, paymentMethod: string) => {
    const rawSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const subtotal = Number(rawSubtotal.toFixed(2));
    const discountAmount = appliedCoupon ? Number((subtotal * (appliedCoupon.discountPercent / 100)).toFixed(2)) : 0;
    const total = Number((subtotal - discountAmount).toFixed(2));

    const newOrder: Order = {
      id: 'SS-' + Math.floor(Math.random() * 900000 + 100000),
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      items: [...cart],
      subtotal,
      discount: discountAmount,
      total,
      status: 'ordered',
      paymentMethod,
      shippingAddress,
      trackingHistory: [
        {
          state: 'ordered',
          time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
          description: 'Payment confirmed. Outfit creation is in progress in the royal atelier!'
        },
        {
          state: 'packed',
          time: 'Pending',
          description: 'Your carefully chosen design and beauty products will be wrapped in silk soon.'
        },
        {
          state: 'shipped',
          time: 'Pending',
          description: 'En-route to your door.'
        },
        {
          state: 'out-for-delivery',
          time: 'Pending',
          description: 'The personal delivery concierge will step out soon.'
        },
        {
          state: 'delivered',
          time: 'Pending',
          description: 'The luxury of StyleSphere has successfully arrived at your home.'
        }
      ]
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    setAppliedCoupon(null);
    setCurrentOrderTracking(newOrder);
    setActiveTab('orders');
    return newOrder;
  };

  // Coupons
  const applyCouponCode = (code: string) => {
    const match = availableCoupons.find((c) => c.code.toLowerCase() === code.trim().toLowerCase());
    if (match) {
      setAppliedCoupon(match);
      return { success: true, message: `Coupon applied: ${match.discountPercent}% luxury discount!` };
    }
    return { success: false, message: 'Invalid coupon code. Try BOUTIQUE20 or ROYALTY.' };
  };

  const removeCouponCode = () => {
    setAppliedCoupon(null);
  };

  // server-side AI Stylist call
  const askStylist = async (userPrompt: string) => {
    if (!userPrompt.trim()) return;

    const userMsg: StylistMessage = {
      id: 'usrmsg-' + Date.now(),
      sender: 'user',
      text: userPrompt
    };

    setAiMessages((prev) => [...prev, userMsg]);
    setAiLoading(true);

    try {
      const response = await fetch('/api/stylist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userPrompt,
          history: aiMessages.map(msg => ({
            role: msg.sender === 'user' ? 'user' : 'model',
            text: msg.text
          })),
          availableProducts: products.map(p => ({
            id: p.id,
            brand: p.brand,
            title: p.title,
            category: p.category,
            price: p.price,
            tags: p.tags
          }))
        })
      });

      if (!response.ok) {
        throw new Error('AI Stylist is attending other queens right now.');
      }

      const data = await response.json();
      
      const stylistMsg: StylistMessage = {
        id: 'stylistmsg-' + Date.now(),
        sender: 'stylist',
        text: data.text || 'I love this look! Let me compile some stunning ideas.',
        suggestedProductIds: data.suggestedProductIds || []
      };

      setAiMessages((prev) => [...prev, stylistMsg]);
    } catch (err: any) {
      const errorMsg: StylistMessage = {
        id: 'stylistmsg-err-' + Date.now(),
        sender: 'stylist',
        text: 'Excuse me my queen, I hit a slight connection wrinkle on the runway. Let me check the connection, and please ask again! In the meantime, look at our stunning organza sarees!'
      };
      setAiMessages((prev) => [...prev, errorMsg]);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        selectedSubCategory,
        setSelectedSubCategory,
        selectedBrand,
        setSelectedBrand,
        searchQuery,
        setSearchQuery,
        selectedProduct,
        setSelectedProduct,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        wishlist,
        toggleWishlist,
        moveToCart,
        orders,
        placeOrder,
        userProfile,
        setUserProfile,
        darkMode,
        setDarkMode,
        appliedCoupon,
        applyCouponCode,
        removeCouponCode,
        aiMessages,
        askStylist,
        aiLoading,
        availableCoupons,
        currentOrderTracking,
        setCurrentOrderTracking,
        bgOpacity,
        setBgOpacity,
        bgEnabled,
        setBgEnabled
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
