import { Link, useLoaderData } from 'react-router'

const GameDetail = () => {
  const game = useLoaderData()

  return (
    <main className="min-h-screen bg-[#0b0b0f]">
      <div className="mx-auto max-w-5xl px-5 py-12">
        <Link
          to="/games"
          className="text-sm font-semibold text-purple-400 hover:text-purple-300"
        >
          ← Volver al listado
        </Link>
        <h1 className="mt-6 text-3xl font-bold text-white">{game.title}</h1>
        <div className="mt-6 rounded-xl border border-purple-900 bg-zinc-900 p-6">
          <p className="text-gray-300">Categoría: {game.category}</p>
          <p className="mt-2 text-gray-300">Dificultad: {game.difficulty}</p>
          <p className="mt-2 text-gray-300">Año: {game.releaseYear}</p>
          <p className="mt-5 leading-7 text-gray-200">{game.description}</p>
        </div>
      </div>
    </main>
  )
}

export default GameDetail
