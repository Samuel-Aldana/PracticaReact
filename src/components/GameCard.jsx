import Card from './Card'

const GameCard = ({ game }) => {
  return (
    <Card>
      <h2 className="text-xl font-bold text-white">{game.title}</h2>
      <p className="mt-3 text-gray-300">{game.category}</p>
      <p className="mt-2 text-sm text-gray-400">
        Dificultad: {game.difficulty}
      </p>
      <p className="mt-1 text-sm text-gray-400">Año: {game.releaseYear}</p>
    </Card>
  )
}

export default GameCard
