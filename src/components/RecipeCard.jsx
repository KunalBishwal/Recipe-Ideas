import React from 'react';
import { Clock, MapPin, Tag } from 'lucide-react';

export const RecipeCard = ({ recipe, onClick }) => {
  return (
    <div
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group overflow-hidden transform hover:-translate-y-1"
      onClick={() => onClick(recipe)}
    >
      <div className="relative overflow-hidden">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {recipe.strCategory && (
          <div className="absolute top-3 left-3">
            <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium shadow-lg">
              {recipe.strCategory}
            </span>
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="font-bold text-xl text-gray-800 mb-3 line-clamp-2 group-hover:text-orange-600 transition-colors duration-200">
          {recipe.strMeal}
        </h3>

        <div className="flex items-center justify-between text-sm text-gray-600">
          {recipe.strArea && (
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4 text-green-500" />
              <span>{recipe.strArea}</span>
            </div>
          )}

          {recipe.strTags && (
            <div className="flex items-center space-x-1">
              <Tag className="w-4 h-4 text-amber-500" />
              <span className="truncate">{recipe.strTags.split(',')[0]}</span>
            </div>
          )}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Click to view recipe</span>
            <div className="w-2 h-2 bg-orange-400 rounded-full group-hover:animate-ping" />
          </div>
        </div>
      </div>
    </div>
  );
};
