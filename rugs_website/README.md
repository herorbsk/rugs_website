# Himalayan Rug Industries - E-Commerce Website

A modern, fully responsive e-commerce website for premium handwoven Tibetan rugs. Built with clean, minimalist design and optimized for performance, SEO, and conversions.

## 🎯 Features

### Core E-Commerce Features
- **Product Catalog** with filtering by collection (Contemporary, Traditional, Floral, Modern)
- **Product Detail Pages** with image galleries, specifications, and customization options
- **Shopping Cart** functionality (localStorage-based for client-side management)
- **Add to Cart** with quantity selection and wishlist support
- **Featured Products** section on homepage with customer reviews

### Pages Included
1. **Home (index.html)** - Hero banner, featured products, testimonials, CTAs
2. **Collections (collections.html)** - Product grid with category filtering and sorting
3. **Product Detail (product-detail.html)** - Full product page with customization options
4. **About Us (about.html)** - Brand story, craftsmanship process (9 steps), team values
5. **Contact (contact.html)** - Contact form, "Request a Free Quote" form, map, business hours

### Design Features
- **Mobile-First Responsive Design** - Optimized for all devices
- **Minimalist Aesthetic** - Clean, elegant interface inspired by premium rug retailers
- **Smooth Animations** - Scroll reveal effects and hover interactions
- **Fast Loading** - Optimized images and minimal external dependencies
- **Professional Color Scheme** - Deep maroon (#4A0404), warm gold (#D4AF37)

### SEO & Performance
- **JSON-LD Structured Data** for rich snippets
- **Open Graph Tags** for social media sharing
- **Meta Tags Optimization** for search engines
- **Canonical URLs** to prevent duplicate content
- **Mobile-Friendly** viewport meta tags
- **Google Analytics Ready** (add your GA ID)

### User Interactions
- **Form Validation** for contact and quote forms
- **Real-time Notifications** for cart actions and form submissions
- **Smooth Scrolling** and anchor navigation
- **Mobile Menu Toggle** for navigation on small screens
- **Product Filtering** by category with instant results
- **Sorting Options** (price low-to-high, high-to-low, newest)

## 📁 Project Structure

```
rugs_website/
├── index.html              # Homepage
├── collections.html        # Product collections
├── product-detail.html     # Single product detail page
├── about.html             # About & process page
├── contact.html           # Contact & quote form page
├── style.css              # Main stylesheet (all pages)
├── script.js              # JavaScript functionality
├── assets/
│   └── images/
│       ├── Logo.jpg
│       ├── Wool-1920x1080.jpg
│       └── Wool-Sorting.jpg
└── README.md              # This file
```

## 🎨 Color Scheme

- **Primary Color**: #4A0404 (Deep Maroon)
- **Accent Color**: #D4AF37 (Warm Gold)
- **Background Light**: #FAF9F6 (Off-white)
- **Text Dark**: #2C2C2C
- **Text Light**: #F5F5F5

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A text editor or IDE (VS Code, Sublime Text, etc.)
- Basic knowledge of HTML, CSS, JavaScript

### Installation

1. **Clone or Download** the project files
2. **Open in Editor** - Use your preferred code editor
3. **Update Images** - Replace placeholder images in `assets/images/`
4. **Configure Analytics** - Add your Google Analytics ID
5. **Deploy** - Upload to your hosting provider

### Local Development
```bash
# Simply open index.html in your browser
# Or use a local server
python -m http.server 8000
# Then visit http://localhost:8000
```

## 🛒 Shopping Cart

The shopping cart uses browser localStorage to maintain cart state:

```javascript
// Add to cart
addToCart(productId);

// Remove from cart
removeFromCart(productId);

// Update quantity
updateCartQuantity(productId, quantity);

// Load cart
loadCart();
```

Cart data persists across page refreshes but is stored locally on the user's device.

## 📝 Forms

### Contact Form (contact.html)
- Validates all required fields
- Email format validation
- Shows success/error notifications

### Quote Request Form (contact.html#quote-form)
- Collects detailed rug requirements
- Material and size preferences
- Timeline expectations
- Custom design descriptions

### Newsletter Form (homepage footer)
- Email subscription
- Simple validation

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🔍 SEO Optimization

### On-Page SEO
- Meta descriptions for each page
- Keyword-rich headings (H1, H2, H3)
- Image alt text
- Semantic HTML structure

### Technical SEO
- Canonical URLs
- JSON-LD structured data
- Mobile-responsive design
- Fast page load times
- Clean URL structure

### Content SEO
- Original, high-quality content
- Internal linking strategy
- Keyword optimization
- Long-tail keyword targeting

## 🎯 Analytics Tracking

The site includes Google Analytics integration. To enable:

1. Get your Google Analytics ID from your GA account
2. Replace `G-XXXXXXXXXX` in the `<head>` section with your ID
3. Events are tracked for:
   - Page views
   - Product views
   - Add to cart actions

```javascript
// Example tracking calls
trackProductView(productId, productName);
trackAddToCart(productId, productName, price);
```

## 🔐 Payment Gateway Integration

To add payment processing, integrate:

**Recommended for Nepal/South Asia:**
- **Stripe** - Global, supports NPR
- **PayPal** - Widely accepted
- **Esewa** - Popular in Nepal
- **Khalti** - Nepal-based payment gateway

**Implementation Steps:**
1. Create merchant account
2. Add payment library to `<head>`
3. Create checkout page
4. Handle payment responses
5. Update order status

## 📦 Deployment Options

### Recommended Hosting
1. **Netlify** - Free SSL, CI/CD, excellent for static sites
2. **Vercel** - Optimized for web performance
3. **GitHub Pages** - Free hosting for GitHub users
4. **AWS S3 + CloudFront** - Scalable and reliable
5. **Heroku** - Easy deployment with backend support

### Deployment Steps for Netlify
```bash
# 1. Create Netlify account
# 2. Connect GitHub repository
# 3. Set build command (for static site, leave empty)
# 4. Set publish directory to root folder
# 5. Deploy!
```

## 🔗 Integration Checklist

- [ ] Update company information and contact details
- [ ] Replace all placeholder images
- [ ] Add Google Analytics ID
- [ ] Set up payment gateway
- [ ] Configure email notifications for forms
- [ ] Add SSL certificate
- [ ] Set up domain name
- [ ] Configure email notifications
- [ ] Test all forms and cart functionality
- [ ] Mobile testing on real devices
- [ ] SEO audit and verification
- [ ] Set up automatic backups
- [ ] Monitor performance with Google PageSpeed

## 🐛 Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (Chrome, Safari, Firefox)

## 📊 Performance Optimization

### Current Optimizations
- Minimalist design with few external dependencies
- Optimized Google Fonts loading
- FontAwesome CDN for icons
- Lazy loading ready (can be enhanced)
- CSS minification ready
- JavaScript bundling ready

### Further Optimizations
```html
<!-- Enable image lazy loading -->
<img src="image.jpg" alt="Description" loading="lazy">

<!-- Preload critical resources -->
<link rel="preload" as="font" href="fonts.woff2">

<!-- DNS prefetch for third-party domains -->
<link rel="dns-prefetch" href="//fonts.googleapis.com">
```

## 📞 Support & Contact

**Himalayan Rug Industries**
- Email: Nima.hri@gmail.com
- WhatsApp: +977 9851025007
- Location: Boudha, Kathmandu, Nepal
- Facebook: https://www.facebook.com/profile.php?id=61571803632325

## 📄 License

This website template is provided for use by Himalayan Rug Industries. All content, images, and design are proprietary.

## 🎓 Learning Resources

### HTML/CSS/JavaScript
- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS-Tricks](https://css-tricks.com/)
- [JavaScript.info](https://javascript.info/)

### Web Performance
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [Web.dev Performance Guide](https://web.dev/performance/)

### E-commerce
- [Shopify Blog](https://www.shopify.com/blog/)
- [BigCommerce Resources](https://www.bigcommerce.com/articles/)

## 🚀 Future Enhancements

- [ ] Backend integration for real product database
- [ ] User accounts and order history
- [ ] Multiple language support
- [ ] Advanced product recommendations
- [ ] Customer review system with ratings
- [ ] Inventory management system
- [ ] Email marketing automation
- [ ] Live chat support integration
- [ ] Advanced analytics dashboard
- [ ] Progressive Web App (PWA) features

## 📝 Changelog

### Version 1.0 (January 2026)
- Initial website launch
- Complete e-commerce functionality
- Responsive design
- SEO optimization
- Analytics integration

---

**Last Updated:** January 2026
**Website:** https://himalayan-rugs.com/
**Version:** 1.0
