import { NavLink } from 'react-router-dom'
import logoagrotool from '../assets/agro_tool/agro_tool-removebg-preview.png'
export default function Header() {
  return (
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-3 items-center h-16">
          <div className="justify-self-start flex items-center gap-2">
            <img src={logoagrotool} alt="AgroTool" className="h-10 w-auto" />
          </div>
          <div className="justify-self-center hidden md:block">
            <div className="bg-gray-100 rounded-full px-6 py-2 shadow-sm border border-gray-200">
              <nav className="flex items-center gap-6" aria-label="Navigation principale">
                <NavLink to="/" className={({ isActive }) => isActive ? "text-green-600 font-semibold" : "text-gray-700 hover:text-green-600"}>Accueil</NavLink>
                <NavLink to="/produits" className={({ isActive }) => isActive ? "text-green-600 font-semibold" : "text-gray-700 hover:text-green-600"}>Produits</NavLink>
                <NavLink to="/contact" className={({ isActive }) => isActive ? "text-green-600 font-semibold" : "text-gray-700 hover:text-green-600"}>Contact</NavLink>
                <NavLink to="/apropos" className={({ isActive }) => isActive ? "text-green-600 font-semibold" : "text-gray-700 hover:text-green-600"}>À propos</NavLink>
              </nav>
            </div>
          </div>
          <div className="justify-self-end">
            <NavLink to="/produits" className="inline-flex items-center rounded-md bg-green-600 text-white px-4 py-2 hover:bg-green-700">Shop</NavLink>
          </div>
        </div>
      </div>
    </header>
  )
}