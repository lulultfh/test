import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL

export const getRecipes = async () => {
  const response = await axios.get(API_URL)
  return response.data[0].recipes
}

export const getRecipeById = async (id) => {
  const response = await axios.get(API_URL)

  return response.data[0].recipes.find(
    (recipe) => recipe.id === Number(id)
  )
}