# Alamin Hossain - Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. This portfolio showcases Alamin's skills, experience, and projects as a full-stack developer.

## 🚀 Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive Layout**: Fully responsive design that works on all devices
- **Smooth Animations**: Framer Motion animations for enhanced user experience
- **SEO Optimized**: Built with Next.js for optimal SEO performance
- **Fast Performance**: Optimized for speed and performance
- **Contact Form**: Interactive contact form for potential clients
- **Project Showcase**: Detailed project portfolio with technologies used

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📁 Project Structure

```
cv/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   ├── Projects.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── package.json
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd cv
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Build & Deploy

### Build for Production

```bash
npm run build
# or
yarn build
```

### Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial portfolio commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "New Project"
   - Import your repository
   - Vercel will automatically detect Next.js and deploy
   - Your portfolio will be live at `https://your-project.vercel.app`

### Environment Variables

No environment variables are required for this portfolio project.

## 🎨 Customization

### Personal Information
Update the following files with your information:
- `components/Hero.tsx` - Hero section content
- `components/About.tsx` - About section content
- `components/Experience.tsx` - Work experience
- `components/Projects.tsx` - Project portfolio
- `components/Contact.tsx` - Contact information

### Styling
- Colors: Update `tailwind.config.js` primary colors
- Fonts: Modify `app/globals.css` for custom fonts
- Layout: Adjust spacing and layout in component files

### Content
- Projects: Add/remove projects in `components/Projects.tsx`
- Skills: Update skill levels in `components/Skills.tsx`
- Experience: Modify work history in `components/Experience.tsx`

## 📱 Responsive Design

The portfolio is fully responsive and includes:
- Mobile-first design approach
- Responsive navigation with mobile menu
- Adaptive layouts for all screen sizes
- Touch-friendly interactions

## 🚀 Performance Features

- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic code splitting for optimal loading
- **SEO**: Meta tags and structured data for search engines
- **Accessibility**: ARIA labels and semantic HTML

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Contact

- **Email**: alamin20192019@gmail.com
- **GitHub**: [alamin209](https://github.com/alamin209)
- **LinkedIn**: [Alamin Hossain](https://www.linkedin.com/in/alamin-hossain-751a74b2/)

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
