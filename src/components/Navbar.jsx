import { NavLink } from 'react-router'

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    isActive
      ? 'text-purple-400 font-semibold'
      : 'text-gray-300 hover:text-purple-400'

  return (
    <nav className="border-b border-purple-900 bg-black">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <NavLink to="/" className="text-xl font-bold text-white">
          WikiGame
        </NavLink>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm sm:gap-x-6">
          <NavLink to="/" end className={linkClass}>
            Inicio
          </NavLink>
          <NavLink to="/games" end className={linkClass}>
            Juegos
          </NavLink>
          <NavLink to="/games/favorite" className={linkClass}>
            Favoritos
          </NavLink>
          <NavLink to="/games/add" className={linkClass}>
            Añadir
          </NavLink>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
