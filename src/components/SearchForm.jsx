import React, { useState } from 'react';
import { Search } from 'lucide-react';

export const SearchForm = ({ onSearch, loading }) => {
  const [ingredient, setIngredient] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(ingredient);
  };

  const popularIngredients = [
    'chicken', 'beef', 'rice', 'salmon', 'tomato', 'cheese'
  ];

  return (
    <div className="w-full max-w-2xl mx-auto mb-12">
      <form onSubmit={handleSubmit} className="relative mb-6">
        <div className="relative">
          <input
            type="text"
            value={ingredient}
            onChange={(e) => setIngredient(e.target.value)}
            placeholder="Enter an ingredient (e.g., chicken, pasta, tomato...)"
            className="w-full px-6 py-4 pl-14 text-lg bg-white border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:ring-4 focus:ring-orange-100 outline-none transition-all duration-200 shadow-sm hover:shadow-md"
            disabled={loading}
          />
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
        </div>
        <button
          type="submit"
          disabled={loading || !ingredient.trim()}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
        >
          {loading ? (
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Searching...</span>
            </div>
          ) : (
            'Search'
          )}
        </button>
      </form>

      <div className="flex flex-wrap justify-center gap-2">
        <span className="text-sm text-gray-600 mr-2 py-2">Try:</span>
        {popularIngredients.map((item) => (
          <button
            key={item}
            onClick={() => {
              setIngredient(item);
              onSearch(item);
            }}
            disabled={loading}
            className="px-3 py-1 text-sm bg-gray-100 hover:bg-orange-100 text-gray-700 hover:text-orange-700 rounded-full transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};
