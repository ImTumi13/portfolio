# Portfolio Website - Next.js + TailwindCSS + Framer Motion

A modern, fully responsive portfolio website built with Next.js, TypeScript, TailwindCSS, and Framer Motion animations.

## 🎨 Features

- **Modern Design**: Clean and elegant UI with dark theme
- **Smooth Animations**: Framer Motion transitions on every page
- **Dynamic Projects**: Project routes with detailed case studies
- **Responsive**: Mobile-first responsive design
- **TypeScript**: Full TypeScript support for type safety
- **Optimized**: Fast loading with Next.js optimization
- **SEO Friendly**: Proper metadata and structured data

## 🚀 Getting Started

### Prerequisites
- Node.js 18.0 or later
- npm or yarn

### Installation

1. **Clone the repository** (or copy the files):
```bash
cd "Porfolio Ne"
```

2. **Install dependencies**:
```bash
npm install
```

3. **Run the development server**:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── contact/
│   │   └── page.tsx        # Contact page
│   └── projects/
│       └── [id]/
│           └── page.tsx    # Dynamic project page
├── components/
│   ├── Navbar.tsx          # Navigation bar
│   ├── PageTransition.tsx  # Page animation wrapper
│   └── ProjectCard.tsx     # Project card component
├── data/
│   └── projects.ts         # Projects data
├── public/
│   └── images/             # Project images
├── tailwind.config.js      # Tailwind CSS config
├── tsconfig.json           # TypeScript config
├── next.config.js          # Next.js config
└── package.json            # Dependencies
```

## 🎬 Animation Features

The portfolio uses Framer Motion for smooth transitions:

- **Page transitions** when navigating between routes
- **Staggered animations** for section content
- **Hover effects** on cards and buttons
- **Scroll animations** that trigger when elements come into view
- **Smooth navigation** with the navbar

All animations respect `prefers-reduced-motion` for accessibility.

## 🛠️ Customization

### Update Personal Information
Edit `data/projects.ts` to add your projects and update contact details.

### Modify Colors
Update the color palette in `tailwind.config.js`:
```javascript
colors: {
  "accent-orange": "#fe7b02",
  "accent-blue": "#2a1ed5",
  // ... add your colors
}
```

### Add Project Images
Place images in `public/images/` and update the image paths in `data/projects.ts`.

### Customize Contact Methods
Edit the `contactMethods` array in `app/contact/page.tsx` with your actual contact details.

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## ⚡ Performance Tips

1. **Image Optimization**: Use Next.js `Image` component for automatic optimization
2. **Code Splitting**: Dynamic imports for large components
3. **CSS**: TailwindCSS purges unused styles for smaller bundle size
4. **Animations**: All animations use `will-change` for better performance

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect Next.js and configure settings
5. Deploy!

### Deploy to Other Platforms

```bash
npm run build
npm run start
```

## 📚 Tech Stack

- **Framework**: Next.js 14+
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **Fonts**: Google Fonts (Inter, Instrument Serif, Outfit, Martian Mono)

## 🔗 Useful Links

- [Next.js Documentation](https://nextjs.org/docs)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Support

For questions or issues, feel free to reach out through the contact page or via email.

---

**Happy building!** 🎉
