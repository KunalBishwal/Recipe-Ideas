const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

/**
 * Search recipes by ingredient
 * @param {string} ingredient
 * @returns {Promise<Object>} MealsResponse-like object
 */
export const searchRecipesByIngredient = async (ingredient) => {
  try {
    const response = await fetch(`${BASE_URL}/filter.php?i=${encodeURIComponent(ingredient)}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching recipes by ingredient:', error);
    throw error;
  }
};

/**
 * Get full recipe details by ID
 * @param {string} mealId
 * @returns {Promise<Object>} MealsResponse-like object
 */
export const getRecipeById = async (mealId) => {
  try {
    const response = await fetch(`${BASE_URL}/lookup.php?i=${mealId}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching recipe by ID:', error);
    throw error;
  }
};
