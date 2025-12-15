# Noble Nautica - Website Template

A modern, responsive website for Noble Nautica, featuring a clean design focused on aquatic infrastructure and pool equipment solutions. This website showcases precision-engineered systems and exclusive products for professionals across the globe.

## 🌊 About

Noble Nautica specializes in engineering the future of aquatic infrastructure, delivering precision-engineered systems from Olympic-sized pools to wellness retreats. The website reflects our legacy of craftsmanship and professional-grade solutions.

## ✨ Features

### Core Features
- **Modern Design**: Clean, professional UI with aquatic theme matching brand identity
- **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **Interactive Product Cards**: Clickable technology solution cards with detailed specifications
- **Product Detail Modal**: Comprehensive product information with download functionality
- **Downloadable Spec Sheets**: Generate and download product specification sheets in HTML format

### Website Sections
1. **Hero Section**: Ocean-themed background with compelling headline and call-to-action
2. **Product Categories**: Five main categories (Filtration, Pumps, Air Blowers, Pool Cleaning Equipment, Robotic Pool Cleaners)
3. **Technology Solutions**: Three featured products with clickable cards
   - NN-FC-TM SERIES Filtration Combo
   - NN-VSP-PP Variable-Speed Pumps
   - Radial Flow Gas Pump
4. **Digital Catalogue**: Showcase of product catalogues with download option
5. **About Section**: Company mission and vision
6. **Statistics Banner**: Key metrics (12,000+ sites, 80+ countries, 100+ distributors)
7. **Client Success Stories**: Testimonials and case studies
8. **Newsletter Subscription**: Email subscription with WIBI branding
9. **Footer**: Quote request section and About Us overlay

### Product Detail Features
Each technology solution card opens a detailed modal showing:
- Product summary and description
- **Price range**
- **Quality grade** (Premium/Industrial/Commercial)
- **Weight specifications**
- **Dimensions**
- **Power rating**
- **Warranty information**
- **Key features list**
- **Technical specifications table**
- **Download spec sheet** functionality
- **Contact for quote** button

## 🛠️ Technology Stack

- **React 18**: Modern React with hooks and functional components
- **Vite**: Fast build tool and development server
- **CSS3**: Custom styling with modern features (Grid, Flexbox, Animations)
- **Inter Font**: Google Fonts for professional typography

## 📦 Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository** (or navigate to the project directory)

2. **Install dependencies**:
```bash
npm install
```

3. **Start the development server**:
```bash
npm run dev
```

4. **Open your browser** and navigate to `http://localhost:5173`

## 🚀 Build & Deployment

### Build for Production

```bash
npm run build
```

The optimized production files will be generated in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

This will serve the production build locally for testing.

## 📁 Project Structure

```
noble-nautica/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Navigation bar with Noble Nautica logo
│   │   ├── Hero.jsx                # Hero section with ocean background
│   │   ├── ProductCategories.jsx   # Product category showcase
│   │   ├── TechnologySolutions.jsx # Technology solutions with clickable cards
│   │   ├── ProductDetailModal.jsx  # Product detail modal with specs
│   │   ├── Catalogue.jsx           # Digital catalogue section
│   │   ├── About.jsx               # About us section
│   │   ├── Stats.jsx               # Statistics banner
│   │   ├── ClientStories.jsx       # Client success stories
│   │   ├── Newsletter.jsx         # Newsletter subscription
│   │   ├── Footer.jsx              # Footer with quote section
│   │   └── ProductMenu.jsx         # Product menu modal
│   ├── App.jsx                     # Main app component
│   ├── App.css                     # Global app styles
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Base styles
├── index.html                      # HTML template
├── package.json                    # Dependencies and scripts
├── vite.config.js                  # Vite configuration
├── noble-nautica-data.json         # Product data and content
└── README.md                       # This file
```

## 🎨 Design System

### Colors
- **Primary Blue**: `#1a365d`
- **Medium Blue**: `#1e3a8a`
- **Light Blue**: `#2563eb`
- **Accent Blue**: `#dbeafe`, `#bfdbfe`
- **Background**: `#f5f5f0`
- **Navbar**: `rgba(200, 210, 220, 0.85)`

### Typography
- **Font Family**: Inter (Google Fonts)
- **Headings**: Bold (700-800 weight)
- **Body Text**: Regular (400-500 weight)

### Responsive Breakpoints
- **Desktop**: 1400px max-width
- **Tablet**: 968px
- **Mobile**: 768px

## 🔧 Customization

### Updating Product Data

Product information is stored in `noble-nautica-data.json`. You can update:
- Brand information
- Product categories
- Technology solutions
- Company statistics
- Newsletter content
- Footer information

### Modifying Product Details

Edit the product data in `src/components/TechnologySolutions.jsx` to update:
- Product titles and descriptions
- Prices
- Specifications
- Features
- Technical details

### Styling

- Component-specific styles are in individual CSS files (e.g., `Hero.css`, `Navbar.css`)
- Global styles are in `src/index.css` and `src/App.css`
- Colors can be updated in component CSS files or using CSS variables

## 📱 Features in Detail

### Interactive Product Cards
- Click any technology solution card to view detailed specifications
- Modal displays comprehensive product information
- Download button generates HTML spec sheet

### Download Functionality
- Click "Download Spec Sheet" in product modal
- Generates formatted HTML file with all product details
- File can be opened in browser or converted to PDF
- Includes company branding and professional formatting

### Responsive Design
- Mobile-first approach
- Adaptive layouts for all screen sizes
- Touch-friendly interactions
- Optimized images and assets

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Data Structure

### Product Data Format

```javascript
{
  title: 'Product Name',
  description: 'Product description',
  summary: 'Detailed summary',
  price: 'Price range',
  quality: 'Quality grade',
  weight: 'Weight specification',
  dimensions: 'Dimensions',
  powerRating: 'Power rating',
  warranty: 'Warranty period',
  features: ['Feature 1', 'Feature 2'],
  specifications: {
    'Spec Name': 'Spec Value'
  }
}
```

## 🔒 License

© 2024 Noble Nautica. All rights reserved.

## 📞 Support

For questions or support regarding this website template, please contact Noble Nautica.

---

**Built with ❤️ for Noble Nautica - Engineering the Future of Aquatic Infrastructure**
