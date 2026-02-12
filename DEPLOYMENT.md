# 🚀 Deployment Guide - LuxeShop E-Commerce

## Quick Deploy Options

### Option 1: Vercel (Recommended - Easiest)

**Why Vercel?**
- Optimized for Next.js
- Automatic HTTPS
- Global CDN
- Zero configuration
- Free tier available

**Steps:**
1. Push code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/luxeshop.git
   git push -u origin main
   ```

2. Go to [vercel.com/new](https://vercel.com/new)
3. Sign in with GitHub
4. Import your repository
5. Click "Deploy" (no configuration needed!)
6. Your site will be live at: `https://your-project.vercel.app`

**Custom Domain (Optional):**
- Go to Project Settings → Domains
- Add your custom domain
- Follow DNS configuration instructions

---

### Option 2: Netlify

**Steps:**
1. Push code to GitHub (same as above)

2. Go to [app.netlify.com](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub
5. Select your repository
6. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Node version: 18 or higher
7. Click "Deploy site"

**Custom Domain:**
- Go to Site settings → Domain management
- Add custom domain

---

### Option 3: GitHub Pages (Static Export)

⚠️ **Note:** Some features may not work (like API routes)

1. Update `next.config.mjs`:
   ```javascript
   const nextConfig = {
     output: 'export',
     images: {
       unoptimized: true,
     },
   };
   ```

2. Build:
   ```bash
   npm run build
   ```

3. Deploy `out` folder to GitHub Pages

---

## Pre-Deployment Checklist

- [ ] All dependencies installed (`npm install`)
- [ ] Build succeeds locally (`npm run build`)
- [ ] No TypeScript errors (`npm run lint`)
- [ ] Images loading correctly
- [ ] Mobile responsive
- [ ] Cart functionality working
- [ ] Search working
- [ ] All pages accessible

---

## Environment Variables (If Needed)

For future API integration, create `.env.local`:

```env
NEXT_PUBLIC_API_URL=https://your-api.com
NEXT_PUBLIC_STRIPE_KEY=your_stripe_key
```

Add to Vercel/Netlify:
- Vercel: Settings → Environment Variables
- Netlify: Site settings → Environment variables

---

## Performance Optimization Tips

1. **Image Optimization**
   - Use Next.js Image component (already implemented)
   - Compress images before upload
   - Use WebP format when possible

2. **Code Splitting**
   - Already optimized with Next.js App Router
   - Consider lazy loading heavy components

3. **Caching**
   - Vercel/Netlify handle this automatically
   - Configure cache headers if needed

---

## Troubleshooting

### Build Fails

**Issue:** TypeScript errors
```bash
npm run lint
# Fix any errors shown
```

**Issue:** Missing dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

### Images Not Loading

- Check image URLs are accessible
- Verify `next.config.mjs` image domains
- Ensure images are in `public/` folder or use CDN

### Styles Not Applied

- Clear `.next` folder and rebuild:
  ```bash
  rm -rf .next
  npm run build
  ```

---

## Monitoring & Analytics (Optional)

### Vercel Analytics
- Enable in Vercel dashboard
- Free tier available

### Google Analytics
1. Get tracking ID from Google Analytics
2. Add to `layout.tsx`:
   ```tsx
   <Script src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID" />
   ```

---

## Post-Deployment

1. **Test thoroughly:**
   - All pages load
   - Cart works
   - Search functions
   - Mobile responsive

2. **Share your link:**
   - Add to portfolio
   - Share on LinkedIn
   - Include in resume

3. **Monitor:**
   - Check Vercel/Netlify dashboard
   - Review error logs
   - Monitor performance

---

## Need Help?

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Netlify Docs:** [docs.netlify.com](https://docs.netlify.com)
- **Next.js Docs:** [nextjs.org/docs](https://nextjs.org/docs)

---

**Your live demo URL will be ready in under 5 minutes! 🎉**