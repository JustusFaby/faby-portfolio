# Justus Faby Jeyakumar - Portfolio

A modern, responsive portfolio website built with Next.js 16 and TypeScript. Showcasing full-stack development projects with an elegant UI powered by Tailwind CSS and custom UI components.

## 🌐 Live Demo

**AWS Hosted:** [justus-portfolio.com](https://justus-portfolio.com) *(Update with your actual AWS domain)*

## ✨ Features

- **Responsive Design** - Mobile-first approach ensuring seamless experience across all devices
- **Dark/Light Mode** - Theme provider with automatic dark mode support
- **Smooth Animations** - Intersection Observer for fade-in animations as sections come into view
- **Modern UI Components** - Custom component library with consistent styling
- **SEO Optimized** - Metadata configuration for better search engine visibility
- **Static Site Export** - Optimized for AWS S3 deployment
- **TypeScript** - Full type safety across the application

## 🛠️ Tech Stack

- **Framework:** Next.js 16.0.10 (Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Components:** Custom React components
- **Hosting:** AWS S3 + CloudFront
- **CI/CD:** GitHub Actions

## 📋 Project Sections

### 1. Portfolio Generator
Cloud-deployed static portfolio builder using Next.js 13 and GitHub Pages automation. Converts Markdown input into a professional developer portfolio via remark plugins.
- **GitHub:** [View Repository](https://github.com/JustusFaby/Elevate_Labs_Projects)

### 2. AI-Powered FAQ Chatbot
Cloud-deployed full-stack chatbot using Render and Netlify. Integrated Google Gemini 2.0 Flash API to generate real-time intelligent responses with MongoDB Atlas for secure cloud data storage.
- **GitHub:** [View Repository](https://github.com/JustusFaby/Elevate_Labs_Projects)

### 3. Student-Teacher Appointment System
Cloud-based scheduling platform enabling students to book and manage teacher appointments in real time. Integrated Firebase Authentication and Firestore for streamlined academic scheduling.
- **GitHub:** [View Repository](https://github.com/JustusFaby/Student-Teacher-Booking-Appointment-System)

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ (LTS recommended)
- npm or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📦 Build & Deployment

### Static Build (AWS S3)

The project is configured to export as static HTML files, making it perfect for AWS S3 hosting.

```bash
npm run build
```

This creates an `out` directory containing:
- `index.html` - Default homepage
- `404.html` - Error page
- Static assets in `_next/` directory

### Deploy to AWS S3

1. **Upload to S3 bucket:**
   ```bash
   aws s3 sync out/ s3://your-bucket-name/ --delete
   ```

2. **Configure S3 Static Website Hosting:**
   - Index document: `index.html`
   - Error document: `404.html`

3. **Setup CloudFront (optional but recommended):**
   - Create a CloudFront distribution
   - Set S3 bucket as origin
   - Configure default root object as `index.html`

### GitHub Integration

This project uses GitHub Actions for CI/CD pipeline:
- Automatic builds on push to main branch
- Deployment to AWS S3 on successful build
- Caching for faster builds

## 📂 Project Structure

```
Portfolio/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Homepage
│   └── globals.css         # Global styles
├── components/
│   ├── hero.tsx            # Hero section
│   ├── about.tsx           # About section
│   ├── projects.tsx        # Projects showcase
│   ├── experience.tsx      # Experience section
│   ├── skills.tsx          # Skills section
│   ├── contact.tsx         # Contact section
│   ├── navigation.tsx      # Navigation bar
│   ├── theme-provider.tsx  # Theme switcher
│   └── ui/                 # Reusable UI components
├── hooks/
│   ├── use-in-view.tsx     # Intersection Observer hook
│   └── use-mobile.ts       # Mobile detection hook
├── lib/
│   └── utils.ts            # Utility functions
├── public/
│   ├── favicon.ico         # Favicon
│   └── placeholder-*       # Placeholder assets
├── next.config.mjs         # Next.js configuration
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── package.json            # Dependencies
```

## ⚙️ Configuration

### Theme Support

The project includes theme provider configuration. To customize:
- Edit theme variables in Tailwind config
- Customize color scheme in `components/theme-provider.tsx`

### Metadata

Update personal information in `app/layout.tsx`:
- Title
- Description
- Icons/Favicon

## 🔍 SEO

The portfolio is optimized for search engines with:
- Meta descriptions
- Open Graph tags
- Structured data
- Mobile-friendly design

## 📞 Contact

- **Email:** [Your Email]
- **GitHub:** [github.com/JustusFaby](https://github.com/JustusFaby)
- **LinkedIn:** [Your LinkedIn Profile]

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🎨 Customization

### Add New Sections

1. Create a new component in `components/`
2. Import in `app/page.tsx`
3. Style using Tailwind CSS classes

### Modify Colors

Edit the Tailwind configuration in `tailwind.config.js` to match your brand colors.

### Update Content

Edit individual component files to change text, links, and project information.

## 🐛 Troubleshooting

### Build Issues

If you encounter build errors:
1. Clear `.next` directory: `rm -rf .next`
2. Clear node_modules: `rm -rf node_modules`
3. Reinstall: `npm install`
4. Rebuild: `npm run build`

### AWS Deployment Issues

- Ensure S3 bucket has public access enabled
- Check CloudFront cache settings if changes aren't appearing
- Verify IAM permissions for S3 access

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [AWS S3 Documentation](https://docs.aws.amazon.com/s3/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

---

**Built with ❤️ by Justus Faby Jeyakumar**

Last Updated: January 2026
