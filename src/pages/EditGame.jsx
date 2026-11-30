import { useLoaderData } from 'react-router'
import GameForm from '../components/GameForm'
import { updateGame } from '../services/gamesApi'

const EditGame = () => {
  const game = useLoaderData()

  return (
    <GameForm
      key={game.id}
      initialGame={game}
      onSave={(changes) => updateGame(game.id, changes)}
    />
  )
}

export default EditGame
