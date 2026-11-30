import { Link } from 'react-router'

const NotFound = () => {
  return (
    <main className="min-h-screen bg-[#0b0b0f]">
      <title>Página no encontrada · WikiGame</title>
      <div className="mx-auto max-w-5xl px-5 py-12">
        <p className="text-sm font-semibold text-purple-400">Error 404</p>
        <h1 className="mt-3 text-3xl font-bold text-white">
          Página no encontrada
        </h1>
        <p className="mt-3 text-gray-400">
          Revisa la dirección o vuelve al catálogo.
        </p>
        <Link
          to="/games"
          className="mt-6 inline-block rounded-lg bg-purple-700 px-4 py-2 font-semibold text-white hover:bg-purple-600"
        >
          Ver juegos
        </Link>
      </div>
    </main>
  )
}

export default NotFound
