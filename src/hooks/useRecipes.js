import { useEffect, useState } from 'react'
import { getRecipes } from '../services/recipeService'

const useRecipes = () => {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getRecipes()
      .then((data) => setRecipes(data))
      .finally(() => setLoading(false))
  }, [])

  return {
    recipes,
    loading,
  }
}

export default useRecipes