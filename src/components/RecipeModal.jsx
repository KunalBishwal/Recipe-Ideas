import React, { useEffect, useState } from 'react';
import { X, MapPin, ExternalLink, Youtube } from 'lucide-react';

export const RecipeModal = ({ recipe, isOpen, onClose, onGetDetails }) => {
  const [detailedRecipe, setDetailedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      if (recipe && isOpen) {
        setLoading(true);
        try {
          const details = await onGetDetails(recipe.idMeal);
          setDetailedRecipe(details);
        } catch (error) {
          console.error('Error fetching recipe details:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchDetails();
  }, [recipe, isOpen, onGetDetails]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !recipe) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const formatInstructions = (instructions) => {
    return instructions
      .split(/\r\n|\r|\n/)
      .filter(step => step.trim())
      .map(step => step.trim())
      .filter(step => step.length > 0);
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="relative">
          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            className="w-full h-64 object-cover rounded-t-2xl"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/90 hover:bg-white text-gray-700 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 shadow-lg"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="absolute bottom-4 left-4">
            <h1 className="text-3xl font-bold text-white drop-shadow-lg">
              {recipe.strMeal}
            </h1>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin" />
            <span className="ml-3 text-gray-600">Loading recipe details...</span>
          </div>
        ) : detailedRecipe ? (
          <div className="p-6">
            {/* Recipe Info */}
            <div className="flex flex-wrap gap-4 mb-6 pb-6 border-b border-gray-200">
              {detailedRecipe.strCategory && (
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full" />
                  <span className="text-gray-600">
                    Category:{' '}
                    <span className="font-medium text-gray-800">
                      {detailedRecipe.strCategory}
                    </span>
                  </span>
                </div>
              )}

              {detailedRecipe.strArea && (
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-green-500" />
                  <span className="text-gray-600">
                    Origin:{' '}
                    <span className="font-medium text-gray-800">
                      {detailedRecipe.strArea}
                    </span>
                  </span>
                </div>
              )}

              {detailedRecipe.strTags && (
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-amber-500 rounded-full" />
                  <span className="text-gray-600">
                    Tags:{' '}
                    <span className="font-medium text-gray-800">
                      {detailedRecipe.strTags}
                    </span>
                  </span>
                </div>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Ingredients */}
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <div className="w-6 h-6 bg-orange-500 rounded mr-2" />
                  Ingredients
                </h2>
                <div className="bg-gray-50 rounded-xl p-4">
                  <ul className="space-y-2">
                    {detailedRecipe.ingredients.map((item, index) => (
                      <li
                        key={index}
                        className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0"
                      >
                        <span className="font-medium text-gray-800">{item.ingredient}</span>
                        <span className="text-gray-600">{item.measure}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Instructions */}
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <div className="w-6 h-6 bg-green-500 rounded mr-2" />
                  Instructions
                </h2>
                <div className="bg-gray-50 rounded-xl p-4">
                  <ol className="space-y-3">
                    {formatInstructions(detailedRecipe.strInstructions).map((step, index) => (
                      <li key={index} className="flex">
                        <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 mt-0.5 flex-shrink-0">
                          {index + 1}
                        </span>
                        <span className="text-gray-700 leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            {/* Links */}
            {(detailedRecipe.strYoutube || detailedRecipe.strSource) && (
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Additional Resources
                </h3>
                <div className="flex flex-wrap gap-4">
                  {detailedRecipe.strYoutube && (
                    <a
                      href={detailedRecipe.strYoutube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
                    >
                      <Youtube className="w-5 h-5" />
                      <span>Watch Video</span>
                    </a>
                  )}

                  {detailedRecipe.strSource && (
                    <a
                      href={detailedRecipe.strSource}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
                    >
                      <ExternalLink className="w-5 h-5" />
                      <span>View Source</span>
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="p-6">
            <p className="text-center text-gray-600">
              Failed to load recipe details. Please try again.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
