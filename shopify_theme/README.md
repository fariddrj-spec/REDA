# DIOLATA Shopify Theme

A stunning, premium Shopify theme with purple gradient design, fluid WebGL background animations, and 3D product displays.

## ✨ Features

### Design
- **Fluid Background Animation**: WebGL-based fluid simulation with purple/fuchsia gradients
- **Glass Morphism UI**: Modern frosted glass effects throughout
- **3D Product Display**: Floating product with rotation animation
- **Scroll Animations**: Smooth section reveals and transitions
- **Mobile Optimized**: Hamburger menu, responsive layouts, touch-friendly

### Sections (All Customizable via Theme Editor)
1. **Hero Section** - Eye-catching landing with 3D product
2. **Product Display** - Floating 3D product component
3. **Features Section** - 3-column grid showcasing product benefits
4. **Gallery Section** - Flexible grid layout for images
5. **Testimonials** - Customer reviews with featured highlight
6. **Pricing** - 3-tier pricing cards with featured plan
7. **Newsletter** - Email signup with 10% OFF badge
8. **Header** - Modern pill-style navigation with glass effect
9. **Footer** - Multi-column footer with social links

### Pages
- **Home Page** (index-diolata.json)
- **Product Page** - With variant selector (120g/80g), 3D display, quick add
- **Collection Page** - Grid layout with filters, quick add to cart
- **About Page** - Mission cards, customizable content
- **Contact Page** - Contact form with info cards
- **FAQ Page** - Accordion-style FAQs
- **Cart Page** - Modern cart with quantity controls

## 🚀 Installation

### Option 1: Upload ZIP to Shopify

1. **Download the theme**:
   ```bash
   cd /app
   zip -r diolata-theme.zip shopify_theme/
   ```

2. **Upload to Shopify**:
   - Go to Shopify Admin → Online Store → Themes
   - Click "Add theme" → "Upload zip file"
   - Upload `diolata-theme.zip`
   - Click "Publish" when ready

### Option 2: Use Shopify CLI

```bash
cd /app/shopify_theme
shopify theme push
```

## 📝 Setup Instructions

### 1. Configure Header & Footer

**Header (DIOLATA Header Group)**:
- Go to Theme Editor → Header
- Customize navigation links
- Update logo text

**Footer (DIOLATA Footer Group)**:
- Go to Theme Editor → Footer
- Add your social media links
- Update footer columns
- Configure newsletter signup

### 2. Set Up Home Page

The home page template (`index-diolata.json`) includes:
- Product Display (floating 3D product)
- Hero Section
- Features Section
- Gallery Section
- Testimonials Section
- Pricing Section
- Newsletter Section

**To customize**:
- Go to Online Store → Themes → Customize
- Select "Home" page
- Edit each section's content through the visual editor
- Upload your product images for the 3D display

### 3. Upload Product Images

For the **3D Product Display**:
- Upload an image that shows both FRONT and BACK views side-by-side
- Recommended size: 1600x800px
- The theme will automatically split and animate between views

### 4. Create Products

Create products with:
- **Variants**: 120g and 80g sizes
- **Images**: Multiple angles
- **Description**: Full product details
- **Price**: Set pricing for each variant

### 5. Assign Templates

For each page type:
- **Products**: Use `product-diolata` template
- **Collections**: Use `collection-diolata` template
- **About Page**: Use `page.about` template
- **Contact Page**: Use `page.contact` template
- **FAQ Page**: Use `page.faq` template
- **Cart**: Use `cart-diolata` template

## 🎨 Customization

### Colors

All sections support custom colors through the theme editor:
- **Primary**: #d946ef (Fuchsia)
- **Secondary**: #8b5cf6 (Purple)
- **Accent**: #e9d5ff (Light Purple)
- **Success**: #00D47E (Green)
- **Background**: #0f0518 → #2a0942 (Gradient)

### Fonts

Current fonts:
- **Headings**: Playfair Display (Serif)
- **Body**: Inter (Sans-serif)

To change fonts:
- Go to Theme Settings → Typography
- Select new fonts from Google Fonts

### Fluid Background

The fluid background animation runs automatically. To disable:
- Edit `/layout/theme.liquid`
- Remove the `<canvas id="diolata-fluid">` element
- Remove the `diolata-fluid.js` script tag

## 📱 Mobile Optimization

The theme is fully responsive with:
- **Hamburger Menu**: Slide-in navigation on mobile
- **Stacked Layouts**: Vertical layouts for small screens
- **Touch Gestures**: Swipe-friendly interactions
- **Optimized Images**: Lazy loading and responsive sizes
- **Fluid Animation**: Continues on mobile (optimized performance)

## 🛠️ Technical Details

### File Structure
```
shopify_theme/
├── assets/
│   ├── diolata-theme.css          # Main theme styles
│   ├── diolata-fluid.js           # WebGL fluid animation
│   └── diolata-animations.js      # Scroll & UI animations
├── sections/
│   ├── diolata-hero.liquid
│   ├── diolata-product-display.liquid
│   ├── diolata-features.liquid
│   ├── diolata-gallery.liquid
│   ├── diolata-testimonials.liquid
│   ├── diolata-pricing.liquid
│   ├── diolata-newsletter.liquid
│   ├── diolata-header.liquid
│   ├── diolata-footer.liquid
│   ├── diolata-product-page.liquid
│   ├── diolata-collection-page.liquid
│   ├── diolata-page-about.liquid
│   ├── diolata-page-contact.liquid
│   ├── diolata-page-faq.liquid
│   └── diolata-cart-page.liquid
├── templates/
│   ├── index-diolata.json
│   ├── product-diolata.json
│   ├── collection-diolata.json
│   ├── page.about.json
│   ├── page.contact.json
│   ├── page.faq.json
│   └── cart-diolata.json
└── layout/
    └── theme.liquid
```

### Performance

- **Lazy Loading**: Images load as needed
- **Optimized Animations**: RequestAnimationFrame for smooth 60fps
- **Minimal Dependencies**: Pure CSS/JS, no heavy frameworks
- **Asset Optimization**: Minified and compressed

### Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile Safari/Chrome

## 🧪 Testing

All interactive elements have `data-testid` attributes for automated testing:

```html
<button data-testid="add-to-cart-button">Add to Cart</button>
<input data-testid="newsletter-email-input" />
<div data-testid="product-card-1">...</div>
```

## 🐛 Troubleshooting

### Fluid background not showing
- Check browser console for WebGL errors
- Ensure WebGL is enabled in browser
- Try different browser

### 3D product not rotating
- Verify product image is uploaded correctly
- Check section settings in theme editor
- Ensure image shows both front/back views

### Sections not appearing
- Verify section is added to template JSON
- Check section settings are configured
- Clear browser cache

### Mobile menu not working
- Ensure JavaScript is enabled
- Check browser console for errors
- Try refreshing the page

## 📞 Support

For questions or issues:
- Check Shopify theme documentation
- Review section settings in theme editor
- Inspect browser console for errors

## 📄 License

This theme is proprietary and licensed for use with DIOLATA brand only.

---

**Built with ❤️ for DIOLATA**
*Version 1.0.0*
