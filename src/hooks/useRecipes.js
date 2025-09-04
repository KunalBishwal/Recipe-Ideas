import { useState } from 'react';
import { searchRecipesByIngredient, getRecipeById } from '../utils/api';

export const useRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  const searchRecipes = async (ingredient) => {
    if (!ingredient.trim()) return;

    setLoading(true);
    setError(null);
    setMessage(null);
    setRecipes([]); // clear old results immediately

    try {
      const response = await searchRecipesByIngredient(ingredient);

      if (!response.meals) {
        setMessage(`No recipes found with "${ingredient}". Try a different ingredient!`);
      } else {
        setRecipes(response.meals);
      }
    } catch (err) {
      setError('Failed to fetch recipes. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getRecipeDetails = async (mealId) => {
    try {
      const response = await getRecipeById(mealId);

      if (!response.meals || response.meals.length === 0) {
        return null;
      }

      const meal = response.meals[0];

      // Process ingredients and measurements
      const ingredients = [];
      for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`] || '';

        if (ingredient && ingredient.trim()) {
          ingredients.push({
            ingredient: ingredient.trim(),
            measure: measure.trim(),
          });
        }
      }

      return { ...meal, ingredients };
    } catch (err) {
      console.error('Error fetching recipe details:', err);
      return null;
    }
  };

  const reset = () => {
    setRecipes([]);
    setError(null);
    setMessage(null);
  };

  return {
    recipes,
    loading,
    error,
    message,
    searchRecipes,
    getRecipeDetails,
    reset,
  };
};
