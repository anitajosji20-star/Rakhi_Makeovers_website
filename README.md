# RAKHI'S MAKEOVERS .2ND — Premium Salon Website

A complete, production-ready, fully responsive beauty salon website built with HTML5, CSS3, JavaScript (ES6), Bootstrap 5, and modern web libraries.

![Theme](https://img.shields.io/badge/Theme-Rose%20Gold%20Luxury-b76e79)
![Responsive](https://img.shields.io/badge/Responsive-Mobile%20First-success)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952b3)

## Features

- **Premium UI/UX** — Rose gold luxury theme with glassmorphism, smooth animations, and rounded cards
- **Fully Responsive** — Mobile-first design for desktop, laptop, tablet, iPhone, iPad, and Android
- **28+ Services** — Complete service catalog with pricing and booking links
- **Working Forms** — Appointment & contact forms with validation + EmailJS integration
- **Gallery** — Masonry layout with category filters and GLightbox popup
- **Testimonials** — Swiper.js slider with star animations
- **SEO Optimized** — Meta tags, Open Graph, Twitter Cards, Schema.org, sitemap, robots.txt
- **Performance** — Lazy loading, deferred scripts, optimized assets
- **Accessibility** — ARIA labels, semantic HTML, keyboard navigation, reduced motion support
- **Extra Features** — Dark mode, loading screen, search popup, FAQ, cookie consent, newsletter, floating buttons

## Project Structure

```
├── index.html              # Home page (all sections)
├── about.html              # About page
├── services.html           # All services
├── gallery.html            # Full gallery + before/after
├── packages.html           # Pricing packages
├── appointment.html        # Booking form
├── contact.html            # Contact form + map
├── privacy.html            # Privacy policy
├── terms.html              # Terms & conditions
├── 404.html                # Error page
├── robots.txt              # SEO robots file
├── sitemap.xml             # SEO sitemap
├── css/
│   ├── style.css           # Main stylesheet
│   └── responsive.css      # Responsive breakpoints
├── js/
│   ├── main.js             # Core functionality
│   ├── form.js             # Form validation + EmailJS
│   ├── gallery.js          # Gallery filter + lightbox
│   ├── slider.js           # Testimonials swiper
│   └── data.js             # Services & gallery data (easy to edit)
└── assets/
    ├── icons/
    │   └── favicon.svg
    ├── images/             # Add your salon photos here
    └── fonts/              # Custom fonts (optional)
```

## Quick Start

1. **Open locally** — Double-click `index.html` or use a local server:
   ```bash
   npx serve .
   ```

2. **Deploy** — Upload all files to any static hosting (Netlify, Vercel, GitHub Pages, cPanel, etc.)

## Configuration

### Business Details
Edit `js/main.js` → `CONFIG` object:
```javascript
const CONFIG = {
  phone: '+919876543210',
  phoneDisplay: '+91 98765 43210',
  whatsapp: '919876543210',
  email: 'info@rakhismakeovers.com',
  address: '123 Beauty Lane, Fashion Street, Mumbai...',
  mapUrl: 'https://maps.google.com/?q=...',
  instagram: 'https://instagram.com/rakhismakeovers',
  facebook: 'https://facebook.com/rakhismakeovers',
  googleReviews: 'https://g.page/...'
};
```

### Services & Prices
Edit `js/data.js` → `SALON_SERVICES` array. Each service has:
- `title`, `desc`, `price`, `img` (Unsplash photo ID), `icon`, `id`

### Gallery Images
Edit `js/data.js` → `SALON_GALLERY` array. Replace Unsplash IDs with your own images in `assets/images/`.

### EmailJS Setup
1. Create account at [emailjs.com](https://www.emailjs.com)
2. Create email service + templates for appointment and contact forms
3. Update `js/form.js`:
   ```javascript
   const EMAILJS_CONFIG = {
     publicKey: 'YOUR_PUBLIC_KEY',
     serviceId: 'YOUR_SERVICE_ID',
     appointmentTemplateId: 'YOUR_APPOINTMENT_TEMPLATE_ID',
     contactTemplateId: 'YOUR_CONTACT_TEMPLATE_ID'
   };
   ```

### Google Maps
Replace the iframe `src` in `contact.html` with your salon's embed URL from Google Maps.

### Domain & SEO
Update URLs in:
- `sitemap.xml`
- `robots.txt`
- Meta canonical tags in each HTML file

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic structure |
| CSS3 | Custom styling + CSS variables |
| JavaScript ES6 | Interactivity |
| Bootstrap 5 | Grid & components |
| Font Awesome 6 | Icons |
| Google Fonts | Playfair Display + Poppins |
| AOS | Scroll animations |
| Swiper.js | Testimonials & reviews sliders |
| GLightbox | Gallery lightbox |
| EmailJS | Form email delivery |

## Browser Support

Chrome, Edge, Firefox, Safari — latest 2 versions on all devices.

## Performance Tips

- Replace Unsplash URLs with compressed WebP images in `assets/images/`
- Enable gzip/brotli compression on your web server
- Use a CDN for static assets in production
- Run Lighthouse audit after deploying with real images

## License

© 2026 RAKHI'S MAKEOVERS .2ND. All rights reserved.

---

Built with care for **RAKHI'S MAKEOVERS .2ND** — *Beauty Begins Here.*
