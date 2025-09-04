# Recipe Ideas 🍳

A beautiful, responsive web application that helps you discover delicious recipes based on ingredients you have at home. Built with React, TypeScript, and Tailwind CSS, powered by TheMealDB API.

## ✨ Features

- **Ingredient-based Search**: Enter any ingredient and discover recipes that use it
- **Beautiful Recipe Cards**: Responsive card layout with hover animations and meal thumbnails
- **Detailed Recipe View**: Click any recipe to see full ingredients, step-by-step instructions, and additional resources
- **Error Handling**: Comprehensive error states and user-friendly messages
- **Mobile Responsive**: Optimized for all screen sizes from mobile to desktop
- **Loading States**: Smooth loading animations and feedback
- **External Links**: Direct links to YouTube videos and recipe sources when available
- **Popular Ingredients**: Quick-access buttons for common ingredients

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd recipe-ideas
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🛠️ Technologies Used

- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework for rapid styling
- **Lucide React** - Beautiful, customizable icons
- **TheMealDB API** - Free recipe database API

## 📱 Responsive Design

The application is designed with a mobile-first approach and includes:

- **Mobile** (<768px): Single column layout with optimized touch targets
- **Tablet** (768px-1024px): Two-column recipe grid
- **Desktop** (>1024px): Multi-column layout with enhanced hover effects

## 🎨 Design Features

- **Color Palette**: Warm, food-themed colors (orange, green, amber)
- **Typography**: Clean, readable fonts with proper hierarchy
- **Animations**: Smooth transitions and micro-interactions
- **Cards**: Modern card design with shadows and hover effects
- **Modal**: Full-screen recipe details with backdrop blur

## 📖 API Integration

The app integrates with TheMealDB API using two main endpoints:

1. **Search by Ingredient**: `https://www.themealdb.com/api/json/v1/1/filter.php?i={ingredient}`
2. **Recipe Details**: `https://www.themealdb.com/api/json/v1/1/lookup.php?i={mealId}`

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── SearchForm.tsx   # Ingredient search form
│   ├── RecipeCard.tsx   # Recipe card component
│   ├── RecipeModal.tsx  # Detailed recipe modal
│   ├── LoadingSpinner.tsx # Loading state component
│   └── ErrorMessage.tsx # Error handling component
├── hooks/              # Custom React hooks
│   └── useRecipes.ts   # Recipe management hook
├── types/              # TypeScript type definitions
│   └── recipe.ts       # Recipe-related types
├── utils/              # Utility functions
│   └── api.ts          # API interaction functions
└── App.tsx             # Main application component
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [TheMealDB](https://www.themealdb.com/) for providing the free recipe API
- [Lucide](https://lucide.dev/) for the beautiful icons
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework

## Live Demo
- 🚀 Live App: [Recipe Ideas](https://wd5flw-5173.csb.app/)
- 💻 Source Code (CodeSandbox): [View on CodeSandbox](https://codesandbox.io/p/github/KunalBishwal/Recipe-Ideas/main)


---

Made with ❤️ for food lovers everywhere! 🍽️
