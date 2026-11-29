import { useEffect, useState } from 'react'
import { ClipLoader } from 'react-spinners'
import GameCard from '../components/GameCard'

const List = () => {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadGames = async () => {
      try {
        const response = await fetch('/api/games')
        if (!response.ok) throw new Error('No se pudieron cargar los juegos')

        const data = await response.json()
        if (!Array.isArray(data))
          throw new Error('La lista de juegos no es válida')
        setGames(data)
      } catch {
        setError(
          'No pudimos cargar los juegos. Comprueba que el servidor esté encendido.',
        )
      } finally {
        setLoading(false)
      }
    }

    loadGames()
  }, [])

  return (
    <main className="min-h-screen bg-[#0b0b0f]">
      <div className="mx-auto max-w-5xl px-5 py-12">
        <h1 className="text-3xl font-bold text-white">Juegos</h1>
        <p className="mt-3 text-gray-400">Explora los juegos del catálogo.</p>

        {loading && (
          <div
            role="status"
            className="mt-10 flex items-center gap-3 text-gray-300"
          >
            <ClipLoader color="#a855f7" size={24} />
            <span>Cargando juegos...</span>
          </div>
        )}

        {!loading && error && (
          <p
            role="alert"
            className="mt-8 rounded-lg border border-purple-900 p-5 text-gray-200"
          >
            {error}
          </p>
        )}

        {!loading && !error && games.length === 0 && (
          <p className="mt-8 rounded-lg border border-purple-900 p-5 text-gray-300">
            Todavía no hay juegos en el catálogo.
          </p>
        )}

        {!loading && !error && games.length > 0 && (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {games.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

export default List
