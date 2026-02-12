# 🛍️ VelStore - Premium E-Commerce Platform

A modern, full-featured e-commerce application built with Next.js 14, TypeScript, and Tailwind CSS.

## ✨ Features

### Core Functionality
- 🛒 **Shopping Cart** - Real-time cart with persistent storage
- ❤️ **Wishlist** - Save favorite products
- 🔍 **Search & Filter** - Advanced product search and category filtering
- 📱 **Responsive Design** - Mobile-first, works on all devices
- ⚡ **Fast Performance** - Optimized with Next.js App Router

### Advanced Features
- 🎨 **Premium UI/UX** - Modern, clean design with smooth animations
- 🔄 **Real-time Updates** - Instant cart and wishlist synchronization
- 💾 **State Persistence** - Cart and wishlist data saved locally
- 🎯 **Product Details** - Comprehensive product pages with variants
- 🏷️ **Discount Display** - Dynamic discount calculations
- ⭐ **Product Ratings** - Star ratings and review counts
- 🎨 **Color & Size Selection** - Product variant selection
- 📊 **Stock Management** - Real-time stock status
- 🚚 **Shipping Calculator** - Dynamic shipping cost calculation

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** Zustand with persistence
- **Icons:** Lucide React
- **Image Optimization:** Next.js Image

## 📦 Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd ecommerce-nextjs

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy"

### Environment Variables

No environment variables required for basic functionality. All data is currently mock data.

## 📁 Project Structure

```
ecommerce-nextjs/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Homepage
│   │   └── product/      # Product detail pages
│   ├── components/       # React components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Cart.tsx
│   │   ├── ProductCard.tsx
│   │   └── ...
│   ├── lib/              # Utilities and data
│   │   ├── data.ts       # Mock product data
│   │   └── utils.ts      # Helper functions
│   ├── store/            # Zustand state management
│   │   └── useStore.ts
│   └── types/            # TypeScript types
│       └── index.ts
├── public/               # Static assets
├── tailwind.config.ts    # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies
```

## 🎨 Key Components

### Header
- Sticky navigation with search
- Shopping cart icon with item count
- Wishlist and user account links
- Mobile-responsive menu

### Product Card
- Product image with hover effects
- Quick add to cart
- Wishlist toggle
- Price and discount display
- Stock status indicator

### Cart (Sliding Panel)
- Real-time quantity updates
- Remove items
- Price breakdown (subtotal, shipping, tax)
- Free shipping threshold
- Persistent across sessions

### Product Detail Page
- Large product images
- Color and size selection
- Quantity selector
- Add to cart and wishlist
- Related products
- Detailed product information

## 🔧 Customization

### Adding New Products

Edit `src/lib/data.ts`:

```typescript
export const products: Product[] = [
  {
    id: 'unique-id',
    name: 'Product Name',
    description: 'Description...',
    price: 99.99,
    originalPrice: 149.99,  // Optional
    image: 'image-url',
    category: 'Category',
    rating: 4.5,
    reviews: 100,
    inStock: true,
    featured: false,
    colors: ['Black', 'White'],  // Optional
    sizes: ['S', 'M', 'L'],      // Optional
  },
  // ... more products
];
```

### Changing Theme Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    500: '#your-color',
    600: '#your-darker-color',
    // ... other shades
  },
}
```

## 📊 Performance Optimizations

- ✅ Next.js Image optimization
- ✅ Code splitting with App Router
- ✅ Lazy loading components
- ✅ Optimized bundle size
- ✅ CSS-in-JS with Tailwind
- ✅ Server-side rendering where applicable

## 🐛 Known Issues & Future Improvements

### Potential Enhancements:
- [ ] Backend API integration
- [ ] User authentication
- [ ] Payment gateway integration
- [ ] Order management system
- [ ] Admin dashboard
- [ ] Product reviews and ratings system
- [ ] Advanced filtering (price range, etc.)
- [ ] Image gallery for products
- [ ] Email notifications
- [ ] Analytics integration

## 📄 License

This is a portfolio project. Feel free to use it as inspiration for your own projects.

## 👤 Author

Edwin Pavel Ekapagliuca - [Your Portfolio/LinkedIn]

## 🙏 Acknowledgments

- Images from Unsplash
- Icons from Lucide React
- Inspiration from modern e-commerce platforms

---

**Built with ❤️ using Next.js and TypeScript**
