# 🐴 HIGH HORSE - Premium Cannabis Dispensary

![Status](https://img.shields.io/badge/status-production--ready-success)
![Version](https://img.shields.io/badge/version-2.0-green)
![License](https://img.shields.io/badge/license-proprietary-red)

Premium static website for High Horse Cannabis Dispensary, built for professionalism and compliance with South African cannabis regulations.

---

## 🌿 Features

- **Age Verification Gate** - Legal compliance with [2018] ZACC 30 Constitutional Court judgment
- **Product Showcase** - Premium flower strains, gourmet edibles, and official merchandise
- **Animated Background** - Font Awesome cannabis-themed icons for brand immersion
- **Responsive Design** - Mobile-first approach, works on all devices
- **Shopping Cart** - LocalStorage-based cart system (payment integration pending)
- **Professional UI** - Neon green theme with smooth animations and glassmorphism

---

## 📁 Project Structure

```
Weed store/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styles (variables, components, responsive)
├── js/
│   └── app.js          # JavaScript logic (cart, menu, age gate)
├── assets/             # Images/media (create this folder for production assets)
├── .gitignore          # Git exclusions
├── SDLC_PLAN.md        # Software Development Life Cycle documentation
└── README.md           # This file
```

---

## 🚀 Getting Started

### Local Development

1. **Clone/Download** the repository
2. **Open `index.html`** in your browser (no build required - pure HTML/CSS/JS)
3. **Edit** files directly in your preferred code editor

### File Linking

The site uses:
- **Google Fonts**: Inter & Outfit
- **Font Awesome 6.0.0** for icons
- **LocalStorage** for cart persistence and age verification

No external dependencies or build tools required for basic deployment.

---

## 🛠️ Production Deployment

### Pre-Deployment Checklist

- [ ] Add real product images to `/assets/` folder
- [ ] Update contact information in footer
- [ ] Test age gate on all browsers
- [ ] Verify mobile responsiveness
- [ ] Set up payment gateway integration (for merch section)
- [ ] Configure SSL certificate
- [ ] Add Google Analytics/tracking (if needed)

### Hosting Options

**Static Hosting (Recommended):**
- Netlify
- Vercel
- GitHub Pages
- Cloudflare Pages

**Steps:**
1. Push code to GitHub repository
2. Connect hosting platform to repository
3. Set build command: `none` (static site)
4. Set publish directory: `/` (root)
5. Deploy!

---

## ⚖️ Legal Compliance

This website operates in accordance with:
- **[2018] ZACC 30** - South African Constitutional Court ruling on private cannabis use
- **Age Verification** - Mandatory 18+ gate
- **Disclaimer** - Clear indication that cannabis sales are in-store only

**Important**: Online cannabis sales are NOT enabled. The site is for information and merch sales only.

---

## 🎨 Customization

### Brand Colors

Edit CSS variables in `css/styles.css`:

```css
:root {
  --color-primary: #39ff14;   /* Neon Green */
  --color-secondary: #8a2be2; /* Blue Violet */
  --color-bg-dark: #050505;   /* Deep Black */
}
```

### Icons

Background icons defined in `js/app.js`:
```javascript
const cannabisIcons = [
  'fa-cannabis', 'fa-joint', 'fa-leaf', 
  'fa-seedling', 'fa-smoking', 'fa-fire'
];
```

---

## 📝 To-Do (Future Enhancements)

- [ ] Integrate Stripe/PayPal for merch purchases
- [ ] Add weekly competition submission form
- [ ] Connect to headless CMS for easy product updates
- [ ] Add blog section for cannabis education
- [ ] Implement user accounts & loyalty program
- [ ] Set up email newsletter integration

---

## 👨‍💻 Development

### Tech Stack
- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Grid, Flexbox
- **Vanilla JavaScript** - No frameworks
- **Font Awesome 6** - Icon library

### Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📄 License

Proprietary - © 2026 High Horse. All rights reserved.

**Not for sale to persons under 18 years of age.**

---

## 📞 Contact

**Physical Location:** 123 Cannabis Way, Cape Town, 8001  
**Hours:** Mon-Sat: 10am - 10pm

For support or inquiries, visit us in-store.

---

**Built with 💚 for the cannabis community.**
