import { useState } from 'react'
import { Link } from 'react-router'
import Card from './Card'
import FavoriteButton from './FavoriteButton'

const GameCard = ({ game, onFavoriteSaved }) => {
  const [expanded, setExpanded] = useState(false)
  const description = game.description ?? ''
  const isLong = description.length > 150
  const visibleDescription =
    isLong && !expanded
      ? `${description.slice(0, 150).trimEnd()}…`
      : description

  return (
    <Card>
      <h2 className="text-xl font-bold text-white">{game.title}</h2>
      <p className="mt-3 text-gray-300">{game.category}</p>
      <p className="mt-2 text-sm text-gray-400">
        Dificultad: {game.difficulty}
      </p>
      <p className="mt-1 text-sm text-gray-400">Año: {game.releaseYear}</p>
      <p className="mt-4 text-sm leading-6 text-gray-300">
        {visibleDescription}
      </p>
      {isLong && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className="mt-2 self-start text-sm font-semibold text-purple-400 hover:text-purple-300"
        >
          {expanded ? 'Ver menos' : 'Ver más'}
        </button>
      )}
      <FavoriteButton game={game} onSaved={onFavoriteSaved} compact />
      <Link
        to={`/games/detalle/${game.id}`}
        className="mt-4 block font-semibold text-purple-400 hover:text-purple-300"
      >
        Ver detalle →
      </Link>
    </Card>
  )
}

export default GameCard
