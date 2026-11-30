export const createGame = async (game) => {
  const response = await fetch('/api/games', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(game),
  })

  if (!response.ok) throw new Error('No se pudo guardar el juego')
  return response.json()
}

export const updateGame = async (id, game) => {
  const response = await fetch(`/api/games/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(game),
  })

  if (!response.ok) throw new Error('No se pudo actualizar el juego')
  return response.json()
}

export const deleteGame = async (id) => {
  const response = await fetch(`/api/games/${id}`, { method: 'DELETE' })
  if (!response.ok) throw new Error('No se pudo eliminar el juego')
}

export const setGameFavorite = async (id, favorite) => {
  const response = await fetch(`/api/games/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ favorite }),
  })

  if (!response.ok) throw new Error('No se pudo actualizar el favorito')
  return response.json()
}
