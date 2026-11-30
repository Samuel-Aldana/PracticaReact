import { Link, isRouteErrorResponse, useRouteError } from 'react-router'

const GameError = () => {
  const error = useRouteError()
  const notFound = isRouteErrorResponse(error) && error.status === 404

  return (
    <main className="min-h-screen bg-[#0b0b0f]">
      <title>
        {notFound ? 'Juego no encontrado' : 'Error de carga'} · WikiGame
      </title>
      <div className="mx-auto max-w-5xl px-5 py-12">
        <h1 className="text-3xl font-bold text-white">
          {notFound ? 'Juego no encontrado' : 'No pudimos cargar el juego'}
        </h1>
        <p className="mt-3 text-gray-400">
          {notFound
            ? 'Revisa el enlace o vuelve al catálogo.'
            : 'Comprueba que el servidor esté encendido e inténtalo de nuevo.'}
        </p>
        <Link
          to="/games"
          className="mt-6 inline-block font-semibold text-purple-400 hover:text-purple-300"
        >
          Volver al listado
        </Link>
      </div>
    </main>
  )
}

export default GameError
