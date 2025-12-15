# Noble Nautica - Web Template with Data

This document contains the complete template structure and data for the Noble Nautica website design.

## Brand Identity

- **Company Name**: Noble Nautica
- **Tagline**: "Engineering the Future of Aquatic Infrastructure"
- **Logo**: Stylized "N" icon with "NOBLE" and "NAUTICA" text
- **Color Scheme**: 
  - Primary: Deep Blue (#1a365d, #1e3a8a, #2563eb)
  - Accent: Light Blue (#dbeafe, #bfdbfe)
  - Background: Light Beige (#f5f5f0)
  - Text: Dark Blue (#1a365d)

## Navigation Structure

```
Home | Products | About | Contact
```

## Hero Section

**Headline**: 
```
Engineering the Future of
Aquatic Infrastructure
```

**Description**:
```
From Olympic-sized pools to wellness retreats, Noble Nautica delivers 
precision-engineered systems and exclusive products, defined by a legacy 
of craftsmanship and trusted by professionals across the globe.
```

**CTA Button**: "Explore Our Product"

**Background**: Deep blue ocean gradient with water effects

## Product Categories Section

**Top Section** (Blurred water background with dark blue box):
- Filtration
- Pumps
- Air Blowers
- Pool Cleaning Equipment
- Robotic Pool Cleaners

**Bottom Section** (Light beige background):
- Tagline: "Trusted leader in pool equipment and technology solutions"

## Technology Solutions Section

**Title**: "technology solutions" (lowercase)

**Products**:

1. **NN-FC-TM SERIES Filtration Combo**
   - Description: "Designed for easy setup of domestic pools, the NN-FC-TM SERIES Filtration Combo offers the ideal solution for home users seeking user-friendly operation and excellent filtration performance."

2. **NN-VSP-PP Variable-Speed Pumps**
   - Description: "NN-VSP-PP variable-speed pumps continuously adjust their water flow to match real-time system demand. This intelligent modulation not only optimizes energy use but also enhances the overall efficiency of plant operations."

3. **Radial Flow Gas Pump**
   - Description: "The Radial Flow Gas Pump is a high-performance air-moving solution, also known as a ring blower, designed to deliver consistent high-pressure airflow for demanding industrial applications."

**CTA Button**: "Explore Our Product"

## Catalogue Section

**Title**: "Our Catalogue"

**Description**:
```
Our digital catalogue redefines product discovery, visually immersive, 
technically robust, and intuitively structured. From spec sheets to standout 
visuals, everything you need to specify with confidence, all in one place.
```

**CTA Buttons**: 
- Top: "Explore Our Product"
- Bottom: "Download Now"

**Mockup Catalogues**:
1. PRODUCT CATALOGUE - "Redefining water solutions for MODERN HOMES"
2. NN-AquaNova Elite
3. NN-AquaNova Pro
4. Additional catalogue designs

## About Section

**Title**: "Crafting the Future of Water Spaces"

**Description**:
```
We're enabling a new era of swimming pool infrastructure - where design meets 
technology, and every solution is as functional as it is visually transparent. 
Our digital catalogue brings this vision to life: design-driven layouts, 
technically advanced details and crystal-clear product presentation. From 
precision specifications to stunning visuals, it's everything you need to 
build with confidence, all in one place.
```

**CTA Button**: "Learn More About Us"

**Visual Element**: 
- Icon: Excellence in Innovation (award/trophy icon)
- Blue gradient circle background

## Statistics Section

**Dark Blue Banner** with three stats:

1. **Installed in 12,000+ sites** (Pool icon)
2. **Exporting to 80+ countries** (Map pin icon)
3. **100+ worldwide distributors** (People icon)

## Client Success Stories Section

**Title**: 
```
Clients Success
Stories
```

**Description**:
```
Manufactured with care, trusted by professionals across every stage of the 
project. From blueprint to build, our partners rely on us for precision, 
performance, and peace of mind.
```

**Visual**: Mountain lake installation image

## Newsletter Section

**Title**: "Subscribe To Our Newsletter"

**Subtitle**: "Be the first to know about new arrivals and offers"

**Form Elements**:
- Email input: "Enter your email"
- Submit button: "Subscribe"

**Brand**: "WIBI" (shown at bottom)

**Logo**: Large stylized "N" in circular background

## Footer Section

**Top Section** (Quote):
- Label: "Get a Quote for Your Pool Business"
- Headline: "Talk to us today."
- Button: "Contact our experts"

**Bottom Section** (About Us):
- Background: House with pool image
- Overlay: Semi-transparent white
- Logo: Noble Nautica with stylized "N"
- Navigation: Home | Products | About | Contact
- Title: "About Us"

## Component Structure

```
App
├── Navbar
│   ├── Logo (N icon + NOBLE NAUTICA)
│   └── Navigation Links
├── Hero
│   ├── Background (Ocean gradient)
│   ├── Title
│   ├── Description
│   └── CTA Button
├── ProductCategories
│   ├── Top (Categories in dark blue box)
│   └── Bottom (Tagline)
├── TechnologySolutions
│   ├── Title
│   ├── Product Cards (3)
│   └── CTA Button
├── Catalogue
│   ├── Top CTA Button
│   ├── Content (Text + Mockups)
│   └── Download Button
├── About
│   ├── Text Content
│   └── Visual (Icon)
├── Stats
│   └── Three Statistics
├── ClientStories
│   ├── Text Content
│   └── Image
├── Newsletter
│   ├── Logo
│   ├── Form
│   └── Brand
└── Footer
    ├── Quote Section
    └── About Section
```

## Design Specifications

### Typography
- **Font Family**: Inter (Google Fonts)
- **Headings**: Bold (700-800 weight)
- **Body**: Regular (400-500 weight)
- **Sizes**: 
  - Hero Title: 4.5rem
  - Section Titles: 2.5-3.5rem
  - Body Text: 1rem-1.25rem

### Spacing
- Section Padding: 4-5rem vertical, 2rem horizontal
- Container Max Width: 1400px
- Grid Gaps: 2-4rem

### Colors
```css
Primary Blue: #1a365d
Medium Blue: #1e3a8a
Light Blue: #2563eb
Accent Blue: #dbeafe, #bfdbfe
Background: #f5f5f0
Navbar: rgba(200, 210, 220, 0.85)
White: #ffffff
Text Dark: #1a365d
Text Light: #4a5568
```

### Border Radius
- Cards: 12-16px
- Buttons: 12px
- Navbar: 50px (pill shape)
- Large Sections: 20-24px

## Responsive Breakpoints

- Desktop: 1400px max-width
- Tablet: 968px
- Mobile: 768px

## Interactive Elements

1. **Product Menu**: Opens on "Products" click
   - Shows all product categories
   - Click category to see subcategories with prices
   - Back button to return to categories

2. **Smooth Scrolling**: Navigation links scroll to sections

3. **Hover Effects**: 
   - Buttons: Transform and shadow
   - Cards: Lift and shadow
   - Links: Underline animation

## Data Structure

### Product Categories
```javascript
{
  'Swimming Pools': {
    subcategories: [
      { name: 'Standard Pool', price: '₹2,50,000 - ₹5,00,000' },
      { name: 'Infinity Pool', price: '₹5,00,000 - ₹10,00,000' },
      // ... more
    ]
  },
  // ... more categories
}
```

### Statistics
```javascript
[
  { icon: '🏊', value: '12,000+', label: 'Installed in sites' },
  { icon: '🌍', value: '80+', label: 'Exporting to countries' },
  { icon: '🤝', value: '100+', label: 'Worldwide distributors' }
]
```

## Implementation Notes

- Built with React 18 + Vite
- All components are modular and reusable
- CSS uses modern features (Grid, Flexbox, CSS Variables)
- Fully responsive design
- Smooth animations and transitions
- Accessible markup

