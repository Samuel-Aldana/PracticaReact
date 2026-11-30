import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import MainLayout from './layouts/MainLayout'

import NotFound from './pages/NotFound'
import Home from './pages/Home'
import List from './pages/List'
import GameDetail from './pages/GameDetail'
import GameError from './pages/GameError'
import AddGame from './pages/AddGame'
import EditGame from './pages/EditGame'

const gameLoader = async ({ params }) => {
  const response = await fetch(`/api/games/${params.id}`)
  if (!response.ok) {
    throw new Response('No se pudo cargar el juego', {
      status: response.status,
    })
  }
  return response.json()
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      { path: 'games', element: <List key="all" /> },
      {
        path: 'games/favorite',
        element: <List key="favorites" favoritesOnly />,
      },
      { path: 'games/add', element: <AddGame /> },
      {
        path: 'games/edit/:id',
        element: <EditGame />,
        loader: gameLoader,
        errorElement: <GameError />,
      },
      {
        path: 'games/detalle/:id',
        element: <GameDetail />,
        loader: gameLoader,
        errorElement: <GameError />,
      },
      { path: '*', element: <NotFound /> },
    ],
  },
])

const App = () => {
  return <RouterProvider router={router} />
}
export default App
