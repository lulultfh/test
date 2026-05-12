const RecipeDetail = ({ recipe }) => {
  return (
    <div className='bg-white rounded-3xl overflow-hidden shadow-sm'>
      <img
        src={recipe.image}
        alt={recipe.title}
        className='w-full h-[400px] object-cover'
      />

      <div className='p-8'>
        <div className='flex flex-wrap items-center gap-3 mb-4'>
          <span className='bg-orange-100 text-orange-500 px-4 py-1 rounded-full text-sm'>
            {recipe.category}
          </span>

          <span className='text-yellow-500'>
            ⭐ {recipe.rating}
          </span>
        </div>

        <h1 className='text-4xl font-bold text-zinc-800 mb-4'>
          {recipe.title}
        </h1>

        <div className='flex gap-5 text-zinc-500 mb-8'>
          <p>⏱ {recipe.duration}</p>
          <p>🔥 {recipe.difficulty}</p>
        </div>

        <div className='grid md:grid-cols-2 gap-10'>
          <div>
            <h2 className='text-2xl font-bold mb-4'>
              Bahan-bahan 🥬
            </h2>

            <ul className='space-y-3'>
              {recipe.ingredients.map((item, index) => (
                <li
                  key={index}
                  className='bg-zinc-100 p-3 rounded-xl'
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className='text-2xl font-bold mb-4'>
              Cara Membuat 👨‍🍳
            </h2>

            <div className='space-y-4'>
              {recipe.steps.map((step, index) => (
                <div
                  key={index}
                  className='flex gap-4 bg-zinc-100 p-4 rounded-xl'
                >
                  <div className='w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center text-sm font-bold'>
                    {index + 1}
                  </div>

                  <p className='text-zinc-700'>
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RecipeDetail