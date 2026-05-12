import MainLayout from '../layouts/MainLayout'
import RecipeList from '../components/recipe/RecipeList'
import Loading from '../components/ui/Loading'
import EmptyState from '../components/ui/EmptyState'
import useRecipes from '../hooks/useRecipes'

const Home = () => {
  const { recipes, loading } = useRecipes()

  return (
    <MainLayout>
      <section className='mb-10'>
        <h1 className='text-4xl font-bold text-zinc-800 mb-3'>
          Temukan Resep Favoritmu 🍴
        </h1>

        <p className='text-zinc-500'>
          Kumpulan resep makanan simpel dan enak.
        </p>
      </section>

      {loading ? (
        <Loading />
      ) : recipes.length > 0 ? (
        <RecipeList recipes={recipes} />
      ) : (
        <EmptyState />
      )}
    </MainLayout>
  )
}

export default Home