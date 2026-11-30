import { useOptimistic, useState, useTransition } from 'react'
import { toast } from 'react-toastify'
import { setGameFavorite } from '../services/gamesApi'

const FavoriteButton = ({ game, onSaved, compact = false }) => {
  const [favorite, setFavorite] = useState(game.favorite === true)
  const [optimisticFavorite, setOptimisticFavorite] = useOptimistic(favorite)
  const [pending, startTransition] = useTransition()

  const handleClick = () => {
    const nextFavorite = !optimisticFavorite

    startTransition(async () => {
      setOptimisticFavorite(nextFavorite)
      try {
        const updated = await setGameFavorite(game.id, nextFavorite)
        const savedFavorite = updated.favorite === true
        startTransition(() => {
          setFavorite(savedFavorite)
          onSaved?.(game.id, savedFavorite)
        })
        toast.success(
          savedFavorite ? 'Añadido a favoritos' : 'Quitado de favoritos',
        )
      } catch {
        toast.error('No pudimos guardar el favorito. Inténtalo de nuevo.')
      }
    })
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={pending}
      aria-pressed={optimisticFavorite}
      className={
        compact
          ? 'mt-3 block text-sm font-semibold text-purple-300 hover:text-purple-200 disabled:opacity-50'
          : 'rounded-lg border border-purple-700 px-4 py-2 font-semibold text-purple-300 hover:bg-purple-950 disabled:opacity-50'
      }
    >
      {optimisticFavorite ? '♥ Quitar de favoritos' : '♡ Añadir a favoritos'}
    </button>
  )
}

export default FavoriteButton
