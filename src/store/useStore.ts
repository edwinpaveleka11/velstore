import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product, User, WishlistItem } from '@/types';

interface StoreState {
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, color?: string, size?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  
  // Wishlist
  wishlist: WishlistItem[];
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  
  // User & Auth
  user: User | null;
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: () => boolean;
  
  // UI State
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  
  // Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Cart State
      cart: [],
      
      addToCart: (product, quantity = 1, color, size) => {
        const cart = get().cart;
        const existingItemIndex = cart.findIndex(
          item => item.id === product.id && 
                  item.selectedColor === color && 
                  item.selectedSize === size
        );
        
        if (existingItemIndex > -1) {
          const newCart = [...cart];
          newCart[existingItemIndex].quantity += quantity;
          set({ cart: newCart });
        } else {
          set({
            cart: [
              ...cart,
              {
                ...product,
                quantity,
                selectedColor: color,
                selectedSize: size,
              },
            ],
          });
        }
      },
      
      removeFromCart: (productId) => {
        set({ cart: get().cart.filter(item => item.id !== productId) });
      },
      
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        
        set({
          cart: get().cart.map(item =>
            item.id === productId ? { ...item, quantity } : item
          ),
        });
      },
      
      clearCart: () => set({ cart: [] }),
      
      // Wishlist State
      wishlist: [],
      
      addToWishlist: (productId) => {
        if (!get().isInWishlist(productId)) {
          set({
            wishlist: [...get().wishlist, { productId, addedAt: new Date().toISOString() }],
          });
        }
      },
      
      removeFromWishlist: (productId) => {
        set({
          wishlist: get().wishlist.filter(item => item.productId !== productId),
        });
      },
      
      isInWishlist: (productId) => {
        return get().wishlist.some(item => item.productId === productId);
      },
      
      // User State
      user: null,
      setUser: (user) => set({ user }),
      
      // Auth Actions (Mock implementation - replace with real API)
      login: async (email, password) => {
        // Mock login - in production, call your API
        const mockUsers = JSON.parse(localStorage.getItem('mockUsers') || '[]');
        const user = mockUsers.find((u: any) => u.email === email && u.password === password);
        
        if (user) {
          const { password: _, ...userWithoutPassword } = user;
          set({ user: userWithoutPassword });
          return true;
        }
        return false;
      },
      
      register: async (name, email, password) => {
        // Mock registration - in production, call your API
        const mockUsers = JSON.parse(localStorage.getItem('mockUsers') || '[]');
        
        // Check if user already exists
        if (mockUsers.some((u: any) => u.email === email)) {
          return false;
        }
        
        const newUser = {
          id: Date.now().toString(),
          name,
          email,
          password, // In production, never store plain passwords!
          avatar: name.charAt(0).toUpperCase(),
          createdAt: new Date().toISOString(),
        };
        
        mockUsers.push(newUser);
        localStorage.setItem('mockUsers', JSON.stringify(mockUsers));
        
        const { password: _, ...userWithoutPassword } = newUser;
        set({ user: userWithoutPassword });
        return true;
      },
      
      logout: () => {
        set({ user: null, cart: [], wishlist: [] });
      },
      
      isAuthenticated: () => {
        return get().user !== null;
      },
      
      // UI State
      isCartOpen: false,
      setIsCartOpen: (open) => set({ isCartOpen: open }),
      
      // Search State
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),
    }),
    {
      name: 'ecommerce-storage',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        user: state.user,
      }),
    }
  )
);