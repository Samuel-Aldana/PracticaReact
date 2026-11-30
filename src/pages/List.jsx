import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { ClipLoader } from 'react-spinners'
import GameCard from '../components/GameCard'

const PAGE_SIZE = 6

const matchesAccess = (game, access) => {
  if (access === 'all') return true

  return (game.unlockables ?? []).some((unlockable) => {
    const options = unlockable.paymentOptions ?? []
    if (access === 'free') return options.length === 0
    if (access === 'game')
      return options.some((option) => option.isPremium === false)
    return options.some((option) => option.isPremium === true)
  })
}

const List = ({ favoritesOnly = false }) => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [pageError, setPageError] = useState('')
  const [updating, setUpdating] = useState(true)
  const [serverPage, setServerPage] = useState({
    data: [],
    items: 0,
    pages: 1,
  })
  const search = searchParams.get('search') ?? ''
  const [category, setCategory] = useState('Todas')
  const [difficulty, setDifficulty] = useState('Todas')
  const [access, setAccess] = useState('all')
  const [page, setPage] = useState(1)
  const useLocalPagination = favoritesOnly || access !== 'all'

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

  useEffect(() => {
    if (useLocalPagination) return

    const controller = new AbortController()
    const loadPage = async () => {
      setUpdating(true)
      setPageError('')

      const params = new URLSearchParams({
        _page: String(page),
        _per_page: String(PAGE_SIZE),
      })
      if (search.trim()) params.set('title:contains', search.trim())
      if (category !== 'Todas') params.set('category', category)
      if (difficulty !== 'Todas') params.set('difficulty', difficulty)

      try {
        const response = await fetch(`/api/games?${params}`, {
          signal: controller.signal,
        })
        if (!response.ok) throw new Error('No se pudo cargar la página')

        const result = await response.json()
        if (!Array.isArray(result.data))
          throw new Error('La respuesta paginada no es válida')
        setServerPage(result)
      } catch {
        if (!controller.signal.aborted)
          setPageError('No pudimos cargar esta página. Inténtalo de nuevo.')
      } finally {
        if (!controller.signal.aborted) setUpdating(false)
      }
    }

    loadPage()
    return () => controller.abort()
  }, [page, search, category, difficulty, useLocalPagination])

  const sourceGames = favoritesOnly
    ? games.filter((game) => game.favorite === true)
    : games
  const categories = [...new Set(sourceGames.map((game) => game.category))]
  const difficulties = [...new Set(sourceGames.map((game) => game.difficulty))]
  const text = search.trim().toLowerCase()
  const filteredGames = sourceGames.filter(
    (game) =>
      game.title.toLowerCase().includes(text) &&
      (category === 'Todas' || game.category === category) &&
      (difficulty === 'Todas' || game.difficulty === difficulty) &&
      matchesAccess(game, access),
  )
  const totalItems = useLocalPagination
    ? filteredGames.length
    : serverPage.items
  const totalPages = useLocalPagination
    ? Math.ceil(filteredGames.length / PAGE_SIZE)
    : serverPage.pages
  const visibleGames = useLocalPagination
    ? filteredGames.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
    : serverPage.data
  const currentError = error || (useLocalPagination ? '' : pageError)
  const resultUpdating = !useLocalPagination && updating

  const clearFilters = () => {
    setSearchParams({}, { replace: true })
    setCategory('Todas')
    setDifficulty('Todas')
    setAccess('all')
    setPage(1)
  }

  const handleFavoriteSaved = (id, favorite) => {
    setGames((current) =>
      current.map((game) => (game.id === id ? { ...game, favorite } : game)),
    )
    setServerPage((current) => ({
      ...current,
      data: current.data.map((game) =>
        game.id === id ? { ...game, favorite } : game,
      ),
    }))
  }

  const inputClass =
    'mt-1 w-full rounded-lg border border-purple-900 bg-zinc-900 px-3 py-2 text-white'

  return (
    <main className="min-h-screen bg-[#0b0b0f]">
      <title>
        {favoritesOnly ? 'Favoritos · WikiGame' : 'Juegos · WikiGame'}
      </title>
      <div className="mx-auto max-w-5xl px-5 py-12">
        <h1 className="text-3xl font-bold text-white">
          {favoritesOnly ? 'Favoritos' : 'Juegos'}
        </h1>
        <p className="mt-3 text-gray-400">
          {favoritesOnly
            ? 'Tus juegos favoritos guardados en el catálogo.'
            : 'Explora los juegos del catálogo.'}
        </p>

        {loading && (
          <div
            role="status"
            className="mt-10 flex items-center gap-3 text-gray-300"
          >
            <ClipLoader color="#a855f7" size={24} />
            <span>Cargando juegos...</span>
          </div>
        )}

        {!loading && currentError && (
          <p
            role="alert"
            className="mt-8 rounded-lg border border-purple-900 p-5 text-gray-200"
          >
            {currentError}
          </p>
        )}

        {!loading && !currentError && games.length === 0 && (
          <p className="mt-8 rounded-lg border border-purple-900 p-5 text-gray-300">
            {favoritesOnly
              ? 'Todavía no hay juegos favoritos.'
              : 'Todavía no hay juegos en el catálogo.'}
          </p>
        )}

        {!loading &&
          !currentError &&
          games.length > 0 &&
          sourceGames.length === 0 && (
            <p className="mt-8 rounded-lg border border-purple-900 p-5 text-gray-300">
              Todavía no hay juegos favoritos. Puedes añadirlos desde el
              detalle.
            </p>
          )}

        {!loading && !currentError && sourceGames.length > 0 && (
          <>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <label className="text-sm text-gray-300">
                Buscar por título
                <input
                  type="search"
                  className={inputClass}
                  value={search}
                  onChange={(event) => {
                    const value = event.target.value
                    setSearchParams(value ? { search: value } : {}, {
                      replace: true,
                    })
                    setPage(1)
                  }}
                  placeholder="Nombre del juego"
                />
              </label>

              <label className="text-sm text-gray-300">
                Categoría
                <select
                  className={inputClass}
                  value={category}
                  onChange={(event) => {
                    setCategory(event.target.value)
                    setPage(1)
                  }}
                >
                  <option value="Todas">Todas</option>
                  {categories.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-sm text-gray-300">
                Dificultad
                <select
                  className={inputClass}
                  value={difficulty}
                  onChange={(event) => {
                    setDifficulty(event.target.value)
                    setPage(1)
                  }}
                >
                  <option value="Todas">Todas</option>
                  {difficulties.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-sm text-gray-300">
                Acceso a desbloqueables
                <select
                  className={inputClass}
                  value={access}
                  onChange={(event) => {
                    setAccess(event.target.value)
                    setPage(1)
                  }}
                >
                  <option value="all">Todos</option>
                  <option value="free">Gratis</option>
                  <option value="game">Moneda del juego</option>
                  <option value="premium">Dinero real</option>
                </select>
              </label>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-gray-400">
                {resultUpdating
                  ? 'Actualizando resultados...'
                  : `${totalItems} de ${sourceGames.length} juegos`}
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="text-sm font-semibold text-purple-400 hover:text-purple-300"
              >
                Limpiar filtros
              </button>
            </div>

            {resultUpdating ? (
              <p role="status" className="mt-8 text-gray-300">
                Cargando página...
              </p>
            ) : totalItems === 0 ? (
              <p className="mt-8 rounded-lg border border-purple-900 p-5 text-gray-300">
                No encontramos juegos con esos filtros.
              </p>
            ) : (
              <>
                <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {visibleGames.map((game) => (
                    <GameCard
                      key={game.id}
                      game={game}
                      onFavoriteSaved={handleFavoriteSaved}
                    />
                  ))}
                </div>
                {totalPages > 1 && (
                  <div className="mt-8 flex items-center justify-center gap-4">
                    <button
                      type="button"
                      disabled={page === 1}
                      onClick={() => setPage(page - 1)}
                      className="rounded-lg border border-purple-900 px-3 py-2 text-sm text-white disabled:opacity-40"
                    >
                      Anterior
                    </button>
                    <span className="text-sm text-gray-300">
                      Página {page} de {totalPages}
                    </span>
                    <button
                      type="button"
                      disabled={page === totalPages}
                      onClick={() => setPage(page + 1)}
                      className="rounded-lg border border-purple-900 px-3 py-2 text-sm text-white disabled:opacity-40"
                    >
                      Siguiente
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>
    </main>
  )
}

export default List
