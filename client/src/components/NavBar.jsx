import { Link } from "react-router-dom"

function NavBar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-800 text-white shadow-md py-4 px-8 flex items-center justify-between">
      <h1 className="text-2xl font-bold tracking-wide hover:text-emerald-400 transition-colors">
        Agenda Personal
      </h1>
      <ul className="flex space-x-6 text-lg">
        <li>
          <Link
            to="/"
            className="hover:text-emerald-400 transition-colors font-medium"
          >
            Inicio
          </Link>
        </li>
        <li>
          <Link
            to="/new"
            className="hover:text-emerald-400 transition-colors font-medium"
          >
            Crear tarea
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default NavBar