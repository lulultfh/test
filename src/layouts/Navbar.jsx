import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='bg-white border-b border-zinc-200 sticky top-0 z-50'>
      <div className='max-w-7xl mx-auto px-4 py-4 flex items-center justify-between'>
        <Link
          to='/'
          className='text-2xl font-bold text-orange-500'
        >
          FoodRecipe 🍜
        </Link>

        <p className='text-sm text-zinc-500'>
          Simple Recipe App
        </p>
      </div>
    </nav>
  )
}

export default Navbar