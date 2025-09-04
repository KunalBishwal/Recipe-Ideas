import React, { useState } from 'react';
import { ChefHat, Heart } from 'lucide-react';
import { SearchForm } from './components/SearchForm';
import { RecipeCard } from './components/RecipeCard';
import { RecipeModal } from './components/RecipeModal';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { useRecipes } from './hooks/useRecipes';

function App() {
  const { recipes, loading, error, searchRecipes, getRecipeDetails } = useRecipes();
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (ingredient) => {
    setHasSearched(true);
    searchRecipes(ingredient);
  };

  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedRecipe(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-center space-x-3">
            <div className="bg-orange-500 p-2 rounded-xl">
              <ChefHat className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">
              Recipe Ideas
            </h1>
          </div>
          <p className="text-center text-gray-600 mt-2">
            Discover delicious recipes based on ingredients you have
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SearchForm onSearch={handleSearch} loading={loading} />

        {loading && <LoadingSpinner />}

        {error && !loading && (
          <ErrorMessage 
            message={error}
            onRetry={() => window.location.reload()}
          />
        )}

        {!loading && !error && hasSearched && recipes.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-8 max-w-md mx-auto">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ChefHat className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-lg font-semibold text-amber-800 mb-2">No recipes found</h3>
              <p className="text-amber-700">Try searching with a different ingredient or check your spelling.</p>
            </div>
          </div>
        )}

        {!loading && !error && recipes.length > 0 && (
          <>
            <div className="mb-6 text-center">
              <p className="text-lg text-gray-600">
                Found <span className="font-semibold text-orange-600">{recipes.length}</span> delicious recipes for you!
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
              {recipes.map((recipe) => (
                <RecipeCard
                  key={recipe.idMeal}
                  recipe={recipe}
                  onClick={handleRecipeClick}
                />
              ))}
            </div>
          </>
        )}

        {!hasSearched && !loading && (
          <div className="text-center py-16">
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  Welcome to Recipe Ideas!
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Enter any ingredient you have in your kitchen, and we'll help you discover amazing recipes 
                  you can make. From simple weeknight dinners to impressive weekend meals, find your next 
                  favorite dish today.
                </p>
                <div className="text-sm text-gray-500">
                  💡 Pro tip: Try common ingredients like "chicken", "beef" or "tomato" to get started!
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white/50 border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-gray-600">
            <p>Powered by <a href="https://www.themealdb.com/" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-medium">TheMealDB</a></p>
            <p className="mt-1 text-sm">Made with ❤️ for food lovers everywhere</p>
          </div>
        </div>
      </footer>

      {/* Recipe Modal */}
      <RecipeModal
        recipe={selectedRecipe}
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onGetDetails={getRecipeDetails}
      />
    </div>
  );
}

export default App;
