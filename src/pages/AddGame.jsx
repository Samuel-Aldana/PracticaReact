import GameForm from '../components/GameForm'
import { createGame } from '../services/gamesApi'

const AddGame = () => <GameForm onSave={createGame} />

export default AddGame
