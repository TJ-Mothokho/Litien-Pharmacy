# Litien Pharmacy Website - User Guide

## Overview

This is a modern, premium, mobile-first pharmacy website built with React, TypeScript, and Tailwind CSS. The website is designed to be **fully JSON-driven**, meaning all business information, services, reviews, FAQs, and contact details are configured through a single JSON file.

## Key Features

✅ **Mobile-First Design** - Optimized for smartphones and tablets  
✅ **JSON-Driven Content** - All content configurable via JSON  
✅ **Modern Healthcare Aesthetic** - Professional dark blue & light blue branding  
✅ **Premium Reviews Section** - Beautiful carousel with Google Reviews  
✅ **Conversion-Focused CTAs** - Phone, WhatsApp, and prescription submission buttons  
✅ **Responsive Components** - Works perfectly on all screen sizes  
✅ **Smooth Animations** - Modern transitions and hover effects  
✅ **Accessibility Friendly** - WCAG compliant structure  

## Configuration

### JSON Configuration File

All website content is managed through `/src/data/pharmacy-config.json`

### JSON Structure

```json
{
  "business": {
    "name": "Pharmacy Name",
    "tagline": "Your headline",
    "description": "Your subheadline",
    "phone": "+27 12 XXX XXXX",
    "whatsapp": "+27 12 XXX XXXX",
    "email": "info@pharmacy.co.za",
    "address": { ... },
    "mapEmbed": "Google Maps embed URL",
    "googleMapsLink": "Google Maps link"
  },
  "hours": [ ... ],
  "attributes": [ ... ],
  "rating": { ... },
  "reviews": [ ... ],
  "services": [ ... ],
  "whyChooseUs": [ ... ],
  "faqs": [ ... ],
  "socials": [ ... ]
}
```

## Customizing Content

### 1. Business Information

Update in `pharmacy-config.json`:

```json
"business": {
  "name": "Your Pharmacy Name",
  "phone": "+27 XX XXX XXXX",
  "whatsapp": "+27 XX XXX XXXX",
  "email": "info@yourpharmacy.co.za"
}
```

### 2. Operating Hours

```json
"hours": [
  {
    "day": "Monday",
    "hours": "9:00 AM – 6:00 PM",
    "isOpen": true
  }
]
```

### 3. Services

Each service requires:
- `id` (unique number)
- `icon` (lucide-react icon name)
- `title`
- `description`
- `highlights` (array of bullet points)

Available icons: `smartphone`, `pill`, `heart-pulse`, `shield-check`, `plane`, `stethoscope`

### 4. Google Reviews

```json
"reviews": [
  {
    "id": 1,
    "author": "Customer Name",
    "rating": 5,
    "date": "2026-06-10",
    "text": "Review text here",
    "verified": true
  }
]
```

### 5. FAQs

```json
"faqs": [
  {
    "id": 1,
    "question": "Your question?",
    "answer": "Your answer here."
  }
]
```

### 6. Social Media Links

```json
"socials": [
  {
    "platform": "facebook",
    "url": "https://facebook.com/yourpage",
    "icon": "facebook"
  }
]
```

## Brand Colors

The website uses CSS custom properties for easy color customization:

```css
--pharmacy-dark-blue: #1e3a8a;     /* Primary brand color */
--pharmacy-light-blue: #60a5fa;    /* Secondary/accent color */
--pharmacy-blue-50: #eff6ff;       /* Light backgrounds */
--pharmacy-blue-100: #dbeafe;      /* Section backgrounds */
```

To change colors, edit `/src/styles/theme.css`

## Sections Overview

1. **Header** - Sticky navigation with logo and CTAs
2. **Hero** - Main headline with trust badges and Google rating
3. **Services** - 6 service cards with icons and descriptions
4. **Why Choose Us** - 6 benefit cards
5. **Reviews** - Premium carousel with Google Reviews
6. **FAQ** - Accordion-style frequently asked questions
7. **Location** - Google Maps embed with contact info
8. **Contact** - Contact form and business details
9. **Footer** - Complete site footer with links
10. **Floating Actions** - WhatsApp and Call buttons

## Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## Call-to-Action Buttons

### Primary CTAs
- **Call Now** - Opens phone dialer
- **WhatsApp Us** - Opens WhatsApp chat
- **Send Prescription** - Opens WhatsApp with pre-filled message

### Floating Buttons
- **WhatsApp Bubble** - Bottom right, always visible
- **Call Button** - Mobile only, bottom right
- **Scroll to Top** - Appears after scrolling

## Key Technologies

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Motion (Framer Motion)** - Animations
- **React Slick** - Review carousel
- **Lucide React** - Icons
- **Radix UI** - Accessible components

## File Structure

```
/src
  /app
    /components
      Header.tsx
      HeroSection.tsx
      ServicesSection.tsx
      WhyChooseUsSection.tsx
      ReviewsSection.tsx
      FAQSection.tsx
      LocationSection.tsx
      ContactSection.tsx
      Footer.tsx
      FloatingActions.tsx
    App.tsx
  /data
    pharmacy-config.json  ← EDIT THIS FILE
  /styles
    theme.css
    tailwind.css
```

## Updating Content

1. Open `/src/data/pharmacy-config.json`
2. Update the relevant section (business, reviews, services, etc.)
3. Save the file
4. The website will automatically reflect changes

## Google Maps Integration

To add your Google Maps:

1. Go to Google Maps
2. Search for your pharmacy
3. Click "Share" → "Embed a map"
4. Copy the iframe URL
5. Update `mapEmbed` in the JSON config
6. Also update `googleMapsLink` with the shareable link

## Mobile Optimization

The website is fully optimized for mobile:
- Touch-friendly buttons (minimum 44px)
- Swipeable review carousel
- Mobile-specific floating CTAs
- Responsive images
- Hamburger menu for navigation
- Optimized typography scaling

## SEO Considerations

While this is a frontend-only implementation, for production you should:
- Add meta tags for SEO
- Include structured data (JSON-LD) for local business
- Add Open Graph tags for social sharing
- Optimize images with proper alt text
- Add sitemap.xml

## Accessibility Features

✓ Semantic HTML structure  
✓ ARIA labels on interactive elements  
✓ Keyboard navigation support  
✓ Focus indicators  
✓ Color contrast compliance (WCAG AA)  
✓ Screen reader friendly  

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Tips

1. **Images**: Use WebP format for better compression
2. **Lazy Loading**: Images load as needed
3. **Code Splitting**: Components load on demand
4. **Caching**: Static assets are cached

## Future Enhancements

Potential additions for production:
- Backend integration for contact form
- Real-time operating hours based on current time
- Online prescription upload system
- Product catalog integration
- Blog/health tips section
- Multi-language support
- Analytics integration

## Support

For customization help or questions about the website structure, refer to the component files in `/src/app/components/`. Each component is well-documented with clear props and structure.

---

**Built for Litien Pharmacy** | Modern, Mobile-First, JSON-Driven
