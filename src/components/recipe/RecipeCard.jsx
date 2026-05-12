import { Link } from 'react-router-dom'

const RecipeCard = ({ recipe }) => {
  return (
    <Link
      to={`/recipe/${recipe.id}`}
      className='bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 group'
    >
      <div className='overflow-hidden'>
        <img
          src={recipe.image}
          alt={recipe.title}
          className='w-full h-56 object-cover group-hover:scale-105 transition duration-300'
        />
      </div>

      <div className='p-5'>
        <div className='flex items-center justify-between mb-3'>
          <span className='bg-orange-100 text-orange-500 text-xs px-3 py-1 rounded-full'>
            {recipe.category}
          </span>

          <span className='text-sm text-yellow-500'>
            ⭐ {recipe.rating}
          </span>
        </div>

        <h2 className='text-xl font-bold text-zinc-800 mb-2'>
          {recipe.title}
        </h2>

        <div className='flex items-center gap-4 text-sm text-zinc-500'>
          <p>⏱ {recipe.duration}</p>
          <p>🔥 {recipe.difficulty}</p>
        </div>
      </div>
    </Link>
  )
}

export default RecipeCard