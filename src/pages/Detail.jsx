import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import RecipeDetail from '../components/recipe/RecipeDetail'
import Loading from '../components/ui/Loading'
import { getRecipeById } from '../services/recipeService'

const Detail = () => {
  const { id } = useParams()

  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getRecipeById(id)
      .then((data) => setRecipe(data))
      .finally(() => setLoading(false))
  }, [id])

  return (
    <MainLayout>
      {loading ? (
        <Loading />
      ) : (
        <RecipeDetail recipe={recipe} />
      )}
    </MainLayout>
  )
}

export default Detail