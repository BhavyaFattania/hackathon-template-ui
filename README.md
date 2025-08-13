# Hackathon Template UI

A modern, responsive, and feature-rich React application template designed for hackathons. Built with Vite, React, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Modern Tech Stack**: React 19, Vite, Tailwind CSS, Framer Motion
- **Responsive Design**: Mobile-first approach with beautiful animations
- **Performance Optimized**: Lazy loading, code splitting, and optimized animations
- **Accessibility**: WCAG compliant with reduced motion support
- **Type Safety**: Full TypeScript support (optional)
- **Component Library**: Reusable UI components with consistent styling
- **Animation System**: Smooth, performant animations with Framer Motion
- **Background Effects**: Canvas-based particle animations and gradients

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── index.js       # Component exports
│   │   ├── TypingAnimation.jsx
│   │   ├── ShimmerButton.jsx
│   │   ├── GlowButton.jsx
│   │   ├── FeatureCard.jsx
│   │   ├── LoadingSpinner.jsx
│   │   └── SparklesBackground.jsx
│   ├── Hero.jsx           # Main hero section
│   ├── Features.jsx       # Features section
│   ├── Navbar.jsx         # Navigation component
│   ├── Footer.jsx         # Footer component
│   └── GlobalAnimatedBackground.jsx
├── hooks/                 # Custom React hooks
│   ├── useTypingAnimation.js
│   └── useCanvasAnimation.js
├── constants/             # Application constants
│   └── index.js
├── layouts/               # Layout components
│   └── MainLayout.jsx
├── pages/                 # Page components
│   ├── Home.jsx
│   ├── Login.jsx
│   └── Signup.jsx
├── styles/                # Global styles
│   └── globals.css
├── lib/                   # Utility functions
│   └── utils.js
├── App.jsx               # Main application component
└── main.jsx             # Application entry point
```

## 🛠️ Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **Icons**: Lucide React, Tabler Icons
- **UI Components**: Radix UI
- **Particles**: tsParticles
- **Linting**: ESLint

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hackathon-template-ui
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Customization

### Colors and Themes

The project uses CSS custom properties for theming. Update the colors in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    DEFAULT: 'hsl(var(--primary))',
    foreground: 'hsl(var(--primary-foreground))'
  },
  // ... other colors
}
```

### Animation Constants

Modify animation settings in `src/constants/index.js`:

```javascript
export const ANIMATION_DURATIONS = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
  VERY_SLOW: 1000,
};
```

### Component Styling

All components use Tailwind CSS classes and can be easily customized by modifying the className props.

## 📱 Responsive Design

The template is fully responsive with breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Reduced motion support
- High contrast color schemes
- Screen reader friendly

## 🎯 Performance Optimizations

- **Code Splitting**: Lazy loading of routes and components
- **Image Optimization**: WebP format with fallbacks
- **Animation Performance**: Hardware-accelerated transforms
- **Bundle Size**: Tree shaking and minification
- **Caching**: Efficient caching strategies

## 🔧 Development Guidelines

### Component Structure

```javascript
import React from 'react';
import { motion } from 'framer-motion';
import { ANIMATION_DURATIONS } from '@/constants';

const ComponentName = ({ prop1, prop2 }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: ANIMATION_DURATIONS.NORMAL }}
      className="component-classes"
    >
      {/* Component content */}
    </motion.div>
  );
};

export default ComponentName;
```

### File Naming Conventions

- **Components**: PascalCase (e.g., `Hero.jsx`)
- **Hooks**: camelCase with `use` prefix (e.g., `useTypingAnimation.js`)
- **Constants**: camelCase (e.g., `index.js`)
- **Styles**: kebab-case (e.g., `globals.css`)

### Import Organization

```javascript
// 1. React and third-party libraries
import React from 'react';
import { motion } from 'framer-motion';

// 2. Internal components
import { TypingAnimation } from '@/components/ui';

// 3. Hooks and utilities
import { useTypingAnimation } from '@/hooks/useTypingAnimation';

// 4. Constants
import { ANIMATION_DURATIONS } from '@/constants';
```

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect the Vite configuration
3. Deploy with zero configuration

### Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Configure build settings if needed

### Other Platforms

The project can be deployed to any static hosting platform that supports SPA routing.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Framer Motion](https://www.framer.com/motion/) for animations
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Vite](https://vitejs.dev/) for build tooling
- [React](https://reactjs.org/) for the framework

## 📞 Support

If you have any questions or need help, please open an issue on GitHub or contact the maintainers.

---

**Happy Hacking! 🚀**
