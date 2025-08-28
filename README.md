# Sweet Dreams Bakery & Café Website

A modern, responsive bakery and café website built with React, TypeScript, and TailwindCSS. This website showcases the bakery's menu, story, gallery, and provides easy ordering capabilities.

## 🍰 Features

### Core Pages
- **Homepage** - Hero section with call-to-action buttons, specialties, and testimonials
- **Menu Page** - Categorized menu items (Cakes, Pastries, Coffee, Snacks) with filtering
- **About Us** - Bakery story, team information, and core values
- **Gallery** - Photo gallery with category filtering
- **Contact** - Contact information, Google Maps placeholder, and contact form

### Key Features
- **Floating Order Buttons** - Sticky call and WhatsApp buttons on all pages
- **Order Form** - Custom order form for customers to place orders
- **Responsive Design** - Mobile-first design that works on all devices
- **Modern UI** - Clean, warm bakery-themed design with smooth animations
- **SEO Optimized** - Meta tags, Open Graph, and proper HTML structure

### Ordering System
- **Call to Order** - Direct phone call integration
- **WhatsApp Ordering** - Pre-filled WhatsApp message for quick ordering
- **Custom Order Form** - Detailed form for specific orders
- **Manual Confirmation** - Orders require phone call confirmation

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bakery-cafe
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The build files will be created in the `build` folder.

## 🛠️ Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: TailwindCSS 3.3
- **Routing**: React Router DOM 6.8
- **Build Tool**: Create React App
- **Fonts**: Google Fonts (Playfair Display, Inter)
- **Icons**: Emoji icons for visual appeal

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Mobile devices** (320px and up)
- **Tablets** (768px and up)
- **Desktop** (1024px and up)
- **Large screens** (1280px and up)

## 🎨 Design System

### Color Palette
- **Bakery Colors**: Warm cream, brown, and gold tones
- **Coffee Colors**: Rich brown and beige shades
- **Accent Colors**: Green for call-to-action buttons

### Typography
- **Headings**: Playfair Display (serif) for elegant bakery feel
- **Body Text**: Inter (sans-serif) for readability

### Components
- **Cards**: Rounded corners with soft shadows
- **Buttons**: Hover effects and smooth transitions
- **Forms**: Clean, accessible form design
- **Navigation**: Sticky navigation with mobile menu

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx      # Navigation component
│   ├── Footer.tsx      # Footer component
│   ├── FloatingOrderButtons.tsx  # Sticky order buttons
│   └── OrderForm.tsx   # Order form modal
├── pages/              # Page components
│   ├── HomePage.tsx    # Homepage
│   ├── MenuPage.tsx    # Menu page
│   ├── AboutPage.tsx   # About us page
│   ├── GalleryPage.tsx # Gallery page
│   └── ContactPage.tsx # Contact page
├── data/               # Static data
│   ├── menuData.ts     # Menu items
│   ├── specialtiesData.ts  # Bakery specialties
│   └── testimonialsData.ts # Customer testimonials
├── types/              # TypeScript type definitions
│   └── index.ts        # Interface definitions
├── App.tsx             # Main app component
├── index.tsx           # App entry point
└── index.css           # Global styles and TailwindCSS
```

## 🔧 Customization

### Updating Contact Information
Edit the phone numbers and WhatsApp links in:
- `src/components/FloatingOrderButtons.tsx`
- `src/pages/ContactPage.tsx`
- `src/components/Footer.tsx`

### Adding Menu Items
Update `src/data/menuData.ts` to add new menu items or modify existing ones.

### Changing Colors
Modify the custom color palette in `tailwind.config.js` under the `extend.colors` section.

### Adding Images
Place actual images in the `public/images/` folder and update the image paths in the data files.

## 📞 Contact Information

**Phone**: +91 98765 43210  
**Email**: hello@sweetdreams.com  
**Address**: 123 Sweet Street, Bakery Lane, Foodie District, Mumbai, Maharashtra 400001, India

## 🕒 Opening Hours

- **Monday - Friday**: 7:00 AM - 9:00 PM
- **Saturday**: 7:00 AM - 10:00 PM
- **Sunday**: 8:00 AM - 8:00 PM

## 🚚 Delivery Information

- Free delivery within 5km radius
- Delivery charges apply beyond 5km
- Minimum order: ₹200

## 📱 Social Media

- **Instagram**: @SweetDreamsBakery
- **Facebook**: Sweet Dreams Bakery
- **WhatsApp**: +91 98765 43210

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Chef Priya** - Founder and inspiration
- **TailwindCSS** - For the amazing utility-first CSS framework
- **React Team** - For the powerful frontend framework
- **Google Fonts** - For beautiful typography

## 📞 Support

For support or questions about the website, please contact:
- **Technical Support**: tech@sweetdreams.com
- **General Inquiries**: hello@sweetdreams.com
- **Phone**: +91 98765 43210

---

**Sweet Dreams Bakery & Café** - Freshly Baked Happiness Every Day! 🍰✨
