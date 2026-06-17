# Quick Start Guide - Litien Pharmacy Website

## 🚀 Getting Started

This website is **100% configurable via JSON** - no coding required for content updates!

## 📝 Making Content Changes

### Step 1: Open the Data File
Navigate to: `/src/app/data/pharmacy-data.json`

### Step 2: Edit the Content
All website content is in this single file. Simply update the values you want to change.

## 🎯 Common Updates

### Update Business Name
```json
"business": {
  "name": "YOUR PHARMACY NAME"
}
```

### Update Phone & WhatsApp
```json
"phone": "+27 XX XXX XXXX",
"whatsapp": "+27XXXXXXXXX"
```
⚠️ **Important**: WhatsApp number should be without spaces or special characters

### Update Address
```json
"address": {
  "full": "Your complete address",
  "street": "Street address",
  "city": "City name",
  "postalCode": "Postal code"
}
```

### Update Google Maps Location
```json
"coordinates": {
  "lat": -25.5007,
  "lng": 28.1094
}
```
💡 Get coordinates from Google Maps: Right-click on your location → Click the coordinates to copy

### Update Operating Hours
```json
"hours": [
  { "day": "Monday", "hours": "9:00 AM - 6:00 PM", "open": true }
]
```

### Add/Edit Reviews
```json
"reviews": [
  {
    "id": 1,
    "author": "Customer Name",
    "rating": 5,
    "date": "2026-06-10",
    "text": "Review text here...",
    "avatar": "https://example.com/photo.jpg"
  }
]
```

### Add/Edit Services
```json
"services": [
  {
    "id": 1,
    "icon": "Pill",
    "title": "Service Name",
    "description": "Service description..."
  }
]
```

**Available Icons**: MessageCircle, Pill, HeartPulse, Users, Plane, Stethoscope

### Add/Edit FAQs
```json
"faqs": [
  {
    "id": 1,
    "question": "Your question?",
    "answer": "Your answer..."
  }
]
```

### Update Social Media
```json
"socials": [
  {
    "platform": "Facebook",
    "url": "https://facebook.com/yourpage",
    "icon": "Facebook"
  }
]
```

**Available Icons**: Facebook, Instagram, Twitter

### Update Google Rating
```json
"rating": {
  "average": 4.8,
  "count": 127
}
```

## 🎨 Design Customization

### Color Scheme
The pharmacy uses a **dark blue and light blue** theme. To change:
1. Open `/src/styles/theme.css`
2. Modify color variables under `:root`

Primary colors:
- `--primary`: #1e3a8a (Dark Blue)
- `--secondary`: #60a5fa (Light Blue)

### Hero Image
To change the main hero image:
1. Open `/src/app/App.tsx`
2. Find the `heroImage` constant
3. Replace with your image URL

## ✅ Checklist for Go-Live

- [ ] Update business name
- [ ] Update all contact information (phone, email, WhatsApp)
- [ ] Update physical address
- [ ] Set correct Google Maps coordinates
- [ ] Update operating hours
- [ ] Replace with real customer reviews
- [ ] Update review photos/avatars
- [ ] Add real social media links
- [ ] Update Google rating
- [ ] Replace hero image with storefront photo
- [ ] Test all phone/WhatsApp links
- [ ] Test contact form
- [ ] Test on mobile devices

## 🔗 Important Links in Website

### Phone Links
Format: `tel:+27123456789`
- Clicking calls directly on mobile
- Opens phone app

### WhatsApp Links
Format: `https://wa.me/27123456789`
- Opens WhatsApp chat
- Can include pre-filled message

### Email Links
Format: `mailto:info@pharmacy.co.za`
- Opens email client

## 📱 Testing Your Changes

### On Desktop
1. Save your JSON file
2. Refresh the browser
3. Check all updated content appears correctly

### On Mobile
1. Test on actual mobile device
2. Verify all buttons work
3. Check WhatsApp opens correctly
4. Test phone call buttons
5. Ensure carousel swipes smoothly

## 🆘 Troubleshooting

### Changes Not Showing?
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- Check for JSON syntax errors (use JSONLint.com)
- Ensure proper comma placement

### WhatsApp Not Working?
- Remove spaces from phone number
- Include country code
- Format: `27123456789` (no + or spaces)

### Map Not Loading?
- Check coordinates are numbers (not strings)
- Verify coordinates are for correct location
- Ensure format: `"lat": -25.5007, "lng": 28.1094`

## 💡 Pro Tips

1. **Always test phone numbers** - Click them on mobile to verify they dial correctly
2. **Use high-quality review photos** - Makes the site look more professional
3. **Keep reviews recent** - Update dates to maintain freshness
4. **Update ratings regularly** - Keep Google rating current
5. **Test on multiple devices** - iPhone, Android, tablets, desktop
6. **Use real customer names** - Build authentic trust
7. **Add variety to reviews** - Mix 4-star and 5-star reviews for authenticity

## 📞 Need Help?

This website is designed to be maintenance-free for content updates. If you need to:
- Change design/layout
- Add new sections
- Modify functionality

You'll need a developer to update the React components.

---

**Remember**: Only edit `/src/app/data/pharmacy-data.json` for content changes. Everything else requires developer knowledge!
