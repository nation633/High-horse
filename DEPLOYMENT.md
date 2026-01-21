# 🚀 HIGH HORSE - Deployment Guide

This document outlines the steps to deploy the High Horse website to production.

---

## Prerequisites

- [ ] Git installed
- [ ] GitHub/GitLab account
- [ ] Hosting platform account (Netlify/Vercel recommended)
- [ ] Domain name (optional but recommended)

---

## Step 1: Initialize Git Repository

```bash
cd "c:\Users\PR070N\Desktop\Weed store"

# Initialize repository
git init

# Add all files
git add .

# First commit
git commit -m "Initial commit - High Horse Cannabis Website v2.0"
```

---

## Step 2: Push to GitHub

1. **Create new repository** on GitHub (name: `high-horse-cannabis`)
2. **Set repository to Private** (recommended for business sites)
3. **Push local code:**

```bash
# Add remote
git remote add origin https://github.com/YOUR_USERNAME/high-horse-cannabis.git

# Push to main branch
git branch -M main
git push -u origin main
```

---

## Step 3: Deploy to Netlify (Recommended)

### Option A: Netlify UI

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect your GitHub account
4. Select `high-horse-cannabis` repository
5. Configure build settings:
   - **Build command:** Leave blank (static site)
   - **Publish directory:** `/` or `.`
6. Click "Deploy site"

### Option B: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

---

## Step 4: Custom Domain Setup

### On Netlify:

1. Go to **Site settings** → **Domain management**
2. Click "Add custom domain"
3. Enter your domain (e.g., `highhorse.co.za`)
4. Update DNS records at your domain registrar:

```
Type: A
Name: @
Value: 75.2.60.5 (Netlify's load balancer)

Type: CNAME
Name: www
Value: YOUR-SITE.netlify.app
```

5. Enable HTTPS (automatic via Let's Encrypt)

---

## Step 5: Production Optimizations

### 1. Add Favicon

Create and add to project root:
- `favicon.ico`
- `favicon-16x16.png`
- `favicon-32x32.png`

Update `index.html`:
```html
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
```

### 2. Add Meta Tags

```html
<!-- Open Graph for social sharing -->
<meta property="og:title" content="High Horse - Premium Cannabis">
<meta property="og:description" content="Premium strains, gourmet edibles, exclusive merch">
<meta property="og:image" content="/assets/og-image.jpg">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
```

### 3. Optimize Images

- Compress all images (TinyPNG, Squoosh)
- Use WebP format where possible
- Add lazy loading: `<img loading="lazy" ...>`

### 4. Add Analytics (Optional)

Google Analytics:
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## Step 6: Testing Checklist

Before going live, test:

- [ ] Age gate works on first visit
- [ ] Age gate remembers user on return
- [ ] Mobile navigation hamburger menu works
- [ ] Cart adds items correctly
- [ ] Cart persists on page reload
- [ ] All links work (navigation, buttons)
- [ ] Animations work smoothly
- [ ] Background icons load
- [ ] Hero icons display and animate
- [ ] Site loads on mobile (iOS & Android)
- [ ] Site loads on desktop (Chrome, Firefox, Safari)
- [ ] HTTPS is active (green padlock)

---

## Step 7: Post-Deployment Monitoring

### Performance

Use [PageSpeed Insights](https://pagespeed.web.dev/) to check:
- Load time
- Mobile performance
- Accessibility score

### Uptime Monitoring

Set up with:
- UptimeRobot (free)
- Pingdom
- Netlify native monitoring

---

## Continuous Deployment Workflow

After initial deployment, updates are automatic:

```bash
# Make changes to code
# Stage changes
git add .

# Commit
git commit -m "Update: Added new product images"

# Push (triggers automatic deploy)
git push origin main
```

Netlify will automatically rebuild and deploy within 1-2 minutes.

---

## Rollback Procedure

If deployment breaks:

1. Go to Netlify dashboard
2. Click "Deploys"
3. Find last working version
4. Click "Publish deploy"

Or via Git:
```bash
git revert HEAD
git push origin main
```

---

## Environment Variables (Future)

When adding payment integration, use environment variables:

In Netlify UI:
- Go to **Site settings** → **Environment variables**
- Add:
  - `STRIPE_PUBLIC_KEY`
  - `STRIPE_SECRET_KEY`

Access in code:
```javascript
const stripeKey = process.env.STRIPE_PUBLIC_KEY;
```

---

## Security Best Practices

- [ ] Enable HTTPS
- [ ] Set security headers (Netlify does this automatically)
- [ ] Don't commit sensitive keys to Git
- [ ] Use `.env` files for secrets
- [ ] Regular dependency updates (if using npm)

---

## Support

For deployment issues:
- Netlify Docs: https://docs.netlify.com/
- GitHub Docs: https://docs.github.com/
- Community: Stack Overflow

---

**Your site is now production-ready!** 🎉

Access at: `https://YOUR-SITE.netlify.app` or your custom domain.
