export const createGame = async (game) => {
  const response = await fetch('/api/games', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(game),
  })

  if (!response.ok) throw new Error('No se pudo guardar el juego')
  return response.json()
}
