import { useState } from 'react'
import { Link, useLoaderData, useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import Card from '../components/Card'
import { deleteGame, setGameFavorite } from '../services/gamesApi'

const formatRequirements = (requirements = []) =>
  requirements.length
    ? requirements
        .map(
          ({ amount, currency }) =>
            `${Number(amount).toLocaleString('es-CO')} ${currency}`,
        )
        .join(' + ')
    : 'Costo no indicado'

const GameDetail = () => {
  const game = useLoaderData()
  const navigate = useNavigate()
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')
  const [favoriteState, setFavoriteState] = useState({
    id: game.id,
    value: game.favorite,
  })
  const [savingFavorite, setSavingFavorite] = useState(false)
  const [favoriteError, setFavoriteError] = useState('')
  const favorite =
    favoriteState.id === game.id ? favoriteState.value : game.favorite

  const handleFavorite = async () => {
    setFavoriteError('')
    setSavingFavorite(true)
    try {
      const updated = await setGameFavorite(game.id, !favorite)
      setFavoriteState({ id: game.id, value: updated.favorite })
      toast.success(
        updated.favorite ? 'Añadido a favoritos' : 'Quitado de favoritos',
      )
    } catch {
      setFavoriteError('No pudimos guardar el favorito. Inténtalo de nuevo.')
    } finally {
      setSavingFavorite(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm(`¿Eliminar "${game.title}" del catálogo?`)) return

    setDeleteError('')
    setDeleting(true)
    try {
      await deleteGame(game.id)
      toast.success('Juego eliminado')
      navigate('/games')
    } catch {
      setDeleteError(
        'No pudimos eliminar el juego. Comprueba que el servidor esté encendido.',
      )
    } finally {
      setDeleting(false)
    }
  }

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
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleFavorite}
            disabled={savingFavorite}
            aria-pressed={Boolean(favorite)}
            className="rounded-lg border border-purple-700 px-4 py-2 font-semibold text-purple-300 hover:bg-purple-950 disabled:opacity-50"
          >
            {savingFavorite
              ? 'Guardando...'
              : favorite
                ? '★ Quitar de favoritos'
                : '☆ Añadir a favoritos'}
          </button>
          <Link
            to={`/games/edit/${game.id}`}
            className="inline-block rounded-lg bg-purple-700 px-4 py-2 font-semibold text-white hover:bg-purple-600"
          >
            Editar juego
          </Link>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="rounded-lg border border-red-700 px-4 py-2 font-semibold text-red-300 hover:bg-red-950 disabled:opacity-50"
          >
            {deleting ? 'Eliminando...' : 'Eliminar juego'}
          </button>
        </div>
        {deleteError && (
          <p role="alert" className="mt-3 text-sm text-red-300">
            {deleteError}
          </p>
        )}
        {favoriteError && (
          <p role="alert" className="mt-3 text-sm text-red-300">
            {favoriteError}
          </p>
        )}
        <div className="mt-6 rounded-xl border border-purple-900 bg-zinc-900 p-6">
          <p className="text-gray-300">Categoría: {game.category}</p>
          <p className="mt-2 text-gray-300">Dificultad: {game.difficulty}</p>
          <p className="mt-2 text-gray-300">Año: {game.releaseYear}</p>
          <p className="mt-2 text-gray-300">Modo: {game.mode}</p>
          <p className="mt-2 text-gray-300">Tipo: {game.gameType}</p>
          <p className="mt-2 text-gray-300">
            Agregado: {new Date(game.createdAt).toLocaleDateString('es-CO')}
          </p>
          <p className="mt-5 leading-7 text-gray-200">{game.description}</p>
        </div>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-white">
            Desbloqueables y habilidades
          </h2>
          {game.unlockables?.length ? (
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {game.unlockables.map((unlockable) => (
                <Card key={unlockable.name}>
                  <h3 className="text-xl font-semibold text-white">
                    {unlockable.name}
                  </h3>
                  <p className="mt-3 text-sm text-gray-300">
                    Acceso: {unlockable.accessType}
                  </p>
                  <p className="mt-2 text-sm text-gray-300">
                    Dónde se consigue: {unlockable.location}
                  </p>
                  <p className="mt-2 text-sm text-gray-300">
                    Para qué sirve: {unlockable.purpose}
                  </p>

                  <h4 className="mt-5 font-semibold text-white">Costo</h4>
                  {unlockable.paymentOptions?.length ? (
                    <ul className="mt-2 list-inside list-disc text-sm text-gray-300">
                      {unlockable.paymentOptions.map((option) => (
                        <li
                          key={`${option.isPremium}-${formatRequirements(option.requirements)}`}
                        >
                          {option.isPremium
                            ? 'Dinero real'
                            : 'Moneda o recursos del juego'}
                          : {formatRequirements(option.requirements)}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-sm text-gray-300">Sin costo</p>
                  )}

                  <h4 className="mt-5 font-semibold text-white">
                    Pasos para conseguirlo
                  </h4>
                  {unlockable.steps?.length ? (
                    <ol className="mt-2 list-inside list-decimal space-y-2 text-sm text-gray-300">
                      {unlockable.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  ) : (
                    <p className="mt-2 text-sm text-gray-400">
                      Todavía no hay pasos.
                    </p>
                  )}
                </Card>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-gray-400">
              Todavía no hay desbloqueables registrados.
            </p>
          )}
        </section>

        <section className="mt-10 rounded-xl border border-purple-900 bg-zinc-900 p-6">
          <h2 className="text-2xl font-bold text-white">Autor</h2>
          <p className="mt-4 text-gray-200">{game.author?.name}</p>
          <p className="mt-2 text-gray-300">Empresa: {game.author?.company}</p>
          <p className="mt-3 text-gray-400">{game.author?.bio}</p>
        </section>
      </div>
    </main>
  )
}

export default GameDetail
