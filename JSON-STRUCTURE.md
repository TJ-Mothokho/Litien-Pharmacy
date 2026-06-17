# Litien Pharmacy Website - JSON Configuration Guide

## Overview
This website is designed to be fully configurable via JSON. All business information, content, services, reviews, FAQs, and contact details are stored in `/src/app/data/pharmacy-data.json`.

## JSON Structure

### Business Information
```json
{
  "business": {
    "name": "Litien Pharmacy",
    "tagline": "Your Trusted Community Pharmacy in Soshanguve",
    "description": "Professional healthcare advice...",
    "phone": "+27 12 345 6789",
    "whatsapp": "+27123456789",
    "email": "info@litienpharmacy.co.za",
    "address": {
      "full": "Complete address string",
      "street": "Street address",
      "city": "City name",
      "postalCode": "Postal code"
    },
    "coordinates": {
      "lat": -25.5007,
      "lng": 28.1094
    }
  }
}
```

### Operating Hours
```json
{
  "hours": [
    { "day": "Monday", "hours": "9:00 AM - 6:00 PM", "open": true },
    ...
  ]
}
```

### Business Attributes
```json
{
  "attributes": [
    { "icon": "Users", "label": "Women-Owned Business" },
    { "icon": "WalkIn", "label": "Walk-ins Welcome" },
    ...
  ]
}
```

Available icons: Users, WalkIn, ParkingCircle, Store, Stethoscope, CreditCard, Smartphone

### Rating & Reviews
```json
{
  "rating": {
    "average": 4.8,
    "count": 127
  },
  "reviews": [
    {
      "id": 1,
      "author": "Customer Name",
      "rating": 5,
      "date": "2026-06-10",
      "text": "Review text...",
      "avatar": "https://..."
    }
  ]
}
```

### Services
```json
{
  "services": [
    {
      "id": 1,
      "icon": "MessageCircle",
      "title": "Service Title",
      "description": "Service description..."
    }
  ]
}
```

Available icons: MessageCircle, Pill, HeartPulse, Users, Plane, Stethoscope

### Why Choose Us
```json
{
  "whyChooseUs": [
    {
      "icon": "Award",
      "title": "Feature Title",
      "description": "Feature description..."
    }
  ]
}
```

Available icons: Award, MapPin, Clock, CreditCard, Heart, ParkingCircle

### FAQs
```json
{
  "faqs": [
    {
      "id": 1,
      "question": "Question text?",
      "answer": "Answer text..."
    }
  ]
}
```

### Social Media
```json
{
  "socials": [
    {
      "platform": "Facebook",
      "url": "https://facebook.com/...",
      "icon": "Facebook"
    }
  ]
}
```

Available icons: Facebook, Instagram, Twitter

## How to Update Content

1. Edit `/src/app/data/pharmacy-data.json`
2. Modify any section as needed
3. Save the file
4. The website will automatically reflect the changes

## Design Tokens

The website uses a custom color scheme defined in `/src/styles/theme.css`:
- **Primary Color**: Dark Blue (#1e3a8a)
- **Secondary Color**: Light Blue (#60a5fa)
- **Accent Color**: Very Light Blue (#dbeafe)
- **Background**: White (#ffffff)
- **Muted**: Light Gray (#f1f5f9)

## Features

✅ Mobile-first responsive design  
✅ JSON-driven content  
✅ Smooth scroll navigation  
✅ Animated sections  
✅ Premium review carousel  
✅ Accordion FAQs  
✅ Google Maps integration  
✅ Contact form  
✅ Floating WhatsApp button  
✅ Call-to-action buttons  
✅ Social media links  

## Sections

1. **Header** - Sticky navigation with CTAs
2. **Hero** - Main banner with rating and trust badges
3. **Services** - Service cards with icons
4. **Why Choose Us** - Feature highlights
5. **Reviews** - Carousel of customer testimonials
6. **FAQ** - Expandable accordion questions
7. **Location** - Google Maps with hours and contact
8. **Contact** - Contact form and info cards
9. **Footer** - Complete business information
10. **Floating Actions** - WhatsApp floating button

## Conversion Goals

The website is optimized to generate:
- Phone calls
- WhatsApp inquiries
- Prescription submissions via WhatsApp
- Walk-in visits
- Customer trust through reviews

## Next Steps

To customize this website for a different business:
1. Update all values in `pharmacy-data.json`
2. Replace the hero image URL in `App.tsx`
3. Update the map coordinates for the correct location
4. Add real customer review photos
5. Update social media links
6. Configure real contact information
