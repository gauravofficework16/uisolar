# UISOLAR - Animated Cards UI

A responsive React application featuring 5 creatively animated cards with modern effects, hover animations, and professional styling.

## Features

✨ **Creative Animations**
- Smooth fade-in animations on page load
- Dynamic hover effects with scale and translate transforms
- Glowing border effects on card hover
- Icon animations with drop shadows

📱 **Responsive Design**
- Mobile-first approach
- Optimized for all screen sizes (480px to 1440px+)
- Flexible grid layout using CSS Grid
- Touch-friendly on mobile devices

🎨 **Brand Colors & Typography**
- Solar Red (#cd001e) - Primary brand color
- Trust Blue (#0a1428) - Dark background
- Powder Blue (#c3dcfa) - Accent text
- Degular font (with Montserrat fallback)
- Professional color system with accessibility in mind

♿ **Accessible**
- High contrast colors for readability
- Respects `prefers-reduced-motion` for accessibility
- Semantic HTML structure
- External links open in new tabs with proper attributes

## Project Structure

```
UISOLAR/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/
│   │   └── Card.js            # Card component
│   ├── data/
│   │   └── cardsData.js        # Cards data with placeholders
│   ├── styles/
│   │   ├── global.css          # Global styles & color system
│   │   └── Card.css            # Card component styles
│   ├── App.js                  # Main App component
│   └── index.js                # React entry point
├── package.json                # Dependencies
├── .gitignore                  # Git ignore rules
└── README.md                   # This file
```

## Installation

1. Navigate to the project directory:
```bash
cd UISOLAR
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

## Building for Production

Create an optimized production build:
```bash
npm run build
```

## Customization

### Update Card Links
Edit `src/data/cardsData.js` to add your actual website links:

```javascript
{
  id: 1,
  icon: '🚀',
  title: 'Innovation Hub',
  description: 'Your description here',
  link: 'https://your-website.com'  // Add your link here
}
```

### Modify Colors
Update CSS variables in `src/styles/global.css`:

```css
:root {
  --solar-red: #cd001e;
  --trust-blue: #0a1428;
  /* ... more colors */
}
```

### Change Card Content
Modify the card data in `src/data/cardsData.js` to update:
- Icons (using emoji or custom content)
- Titles
- Descriptions
- Links

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Color System Reference

| Color | Hex | Usage |
|-------|-----|-------|
| Solar Red | #cd001e | Primary brand color, CTAs |
| Trust Blue | #0a1428 | Dark backgrounds |
| Highlight Blue | #0d133a | Card backgrounds |
| Light Blue | #142350 | Secondary backgrounds |
| Powder Blue | #c3dcfa | Accent text |
| Dark Red | #870000 | Darker variant |
| Light Red | #f50028 | Bright hover state |
| White | #ffffff | Primary text |
| Grey | #ebebeb | Borders, dividers |

## Typography

- **Headings**: Degular Display Semi-Bold (or Montserrat Bold)
- **Subheadings**: Degular Bold (or Montserrat Bold)
- **Body**: Degular Medium (or Montserrat Regular)

## Performance Tips

- Images are not used; lightweight emoji icons instead
- CSS is optimized with CSS Grid and modern features
- Animations use GPU-accelerated properties (transform, opacity)
- No external dependencies besides React

## License

UISOLAR © 2024. All rights reserved.
