# E-Learning System Design

A modern, feature-rich e-learning platform built with Next.js, featuring vibrant colors, interactive components, and unique learning features.

## 🚀 Features

- **Vibrant Color Scheme**: Purple, pink, orange, and indigo gradients
- **Study Streak Counter**: Track your daily learning habits
- **Interactive Quizzes**: Test your knowledge with engaging quizzes
- **Leaderboard**: Compete with other learners
- **Certificate Showcase**: Display your achievements
- **Live Chat Support**: Get help instantly
- **Achievement Badges**: Unlock achievements as you progress
- **Course Recommendations**: Personalized learning paths
- **Social Learning**: Connect with other students

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (version 18 or higher)
- **pnpm** (recommended) or npm/yarn

### Installing pnpm

If you don't have pnpm installed:

```bash
npm install -g pnpm
```

Or using PowerShell (Windows):
```powershell
iwr https://get.pnpm.io/install.ps1 -useb | iex
```

## 🛠️ Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd e-learning-system-design
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```
   
   Or if using npm:
   ```bash
   npm install
   ```

## ▶️ Running the Project

### Development Mode

Start the development server:

```bash
pnpm dev
```

Or with npm:
```bash
npm run dev
```

The application will be available at:
- **Local**: http://localhost:3000
- **Network**: Check the terminal output for the network URL

### Production Build

1. **Build the project**
   ```bash
   pnpm build
   ```

2. **Start the production server**
   ```bash
   pnpm start
   ```

### Other Commands

- **Lint the code**
   ```bash
   pnpm lint
   ```

## 📁 Project Structure

```
e-learning-system-design/
├── app/                    # Next.js app directory
│   ├── admin/             # Admin dashboard pages
│   ├── auth/              # Authentication pages
│   ├── courses/           # Course pages
│   └── page.tsx           # Homepage
├── components/            # React components
│   ├── ui/               # UI components (shadcn/ui)
│   └── ...               # Feature components
├── lib/                   # Utility functions
├── public/               # Static assets
└── styles/               # Global styles
```

## 🎨 Key Components

- `study-streak.tsx` - Study streak tracking
- `interactive-quiz.tsx` - Interactive quiz system
- `leaderboard.tsx` - Leaderboard rankings
- `certificate-showcase.tsx` - Certificate display
- `live-chat-support.tsx` - Live chat widget
- `achievement-badges.tsx` - Achievement system

## 🔧 Configuration

The project uses:
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **shadcn/ui** - UI components
- **Radix UI** - Accessible components

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Notes

- The project uses `pnpm` as the package manager (see `pnpm-lock.yaml`)
- Images are unoptimized in the config (for development)
- TypeScript build errors are ignored in the config (for development)

## 🐛 Troubleshooting

### Port Already in Use

If port 3000 is already in use, Next.js will automatically use the next available port (3001, 3002, etc.)

### Dependency Issues

If you encounter dependency issues:

```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Build Errors

If you get TypeScript errors during build, they're currently ignored in the config. To enable strict checking, modify `next.config.mjs`.

## 📄 License

This project is private and proprietary.

---

**Happy Learning! 🎓**

