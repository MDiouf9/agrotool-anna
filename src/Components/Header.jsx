import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import logoagrotool from '../assets/agro_tool/agro_tool-removebg-preview.png'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white">
      <div className="max-w-7xl mx-auto px-2">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img src={logoagrotool} alt="AgroTool" className="h-12 w-auto" />
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="bg-gray-100 rounded-full px-6 py-2 shadow-sm border border-gray-200">
              <nav className="flex items-center gap-6" aria-label="Navigation principale">
                <NavLink to="/" className={({ isActive }) => isActive ? "text-green-600 font-semibold" : "text-gray-700 hover:text-green-600"}>Accueil</NavLink>
                <NavLink to="/produits" className={({ isActive }) => isActive ? "text-green-600 font-semibold" : "text-gray-700 hover:text-green-600"}>Produits</NavLink>
                <NavLink to="/apropos" className={({ isActive }) => isActive ? "text-green-600 font-semibold" : "text-gray-700 hover:text-green-600"}>À propos</NavLink>
                <NavLink to="/contact" className={({ isActive }) => isActive ? "text-green-600 font-semibold" : "text-gray-700 hover:text-green-600"}>Contact</NavLink>
              </nav>
            </div>
          </div>

          {/* Desktop Shop Button & Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <NavLink to="/produits" className="hidden md:inline-flex items-center rounded-md bg-green-600 text-white px-4 py-2 hover:bg-green-700">Shop</NavLink>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden inline-block p-2"
              aria-label="Menu"
            >
              <svg width="33" height="26" viewBox="0 0 33 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="33" height="3.71429" rx="1.85714" fill="url(#paint0_linear_13_83)"></rect>
                <rect y="22.2857" width="33" height="3.71429" rx="1.85714" fill="url(#paint1_linear_13_83)"></rect>
                <rect x="9" y="11.1429" width="24" height="3.71429" rx="1.85714" fill="url(#paint2_linear_13_83)"></rect>
                <defs>
                  <linearGradient id="paint0_linear_13_83" x1="-8.62252e-09" y1="3.46667" x2="36.0395" y2="3.46666" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#16a34a"></stop>
                    <stop offset="1" stopColor="#15803d"></stop>
                  </linearGradient>
                  <linearGradient id="paint1_linear_13_83" x1="-3.90789" y1="26" x2="33" y2="26" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#16a34a"></stop>
                    <stop offset="1" stopColor="#15803d"></stop>
                  </linearGradient>
                  <linearGradient id="paint2_linear_13_83" x1="5.21062" y1="13" x2="33.0001" y2="13" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#16a34a"></stop>
                    <stop offset="1" stopColor="#15803d"></stop>
                  </linearGradient>
                </defs>
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <nav className="flex flex-col gap-2" aria-label="Navigation mobile">
              <NavLink 
                to="/" 
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) => `px-4 py-2 rounded-md ${isActive ? "bg-green-100 text-green-600 font-semibold" : "text-gray-700 hover:bg-gray-100"}`}
              >
                Accueil
              </NavLink>
              <NavLink 
                to="/produits" 
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) => `px-4 py-2 rounded-md ${isActive ? "bg-green-100 text-green-600 font-semibold" : "text-gray-700 hover:bg-gray-100"}`}
              >
                Produits
              </NavLink>     <NavLink 
                to="/apropos" 
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) => `px-4 py-2 rounded-md ${isActive ? "bg-green-100 text-green-600 font-semibold" : "text-gray-700 hover:bg-gray-100"}`}
              >
                À propos
              </NavLink>
              <NavLink 
                to="/contact" 
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) => `px-4 py-2 rounded-md ${isActive ? "bg-green-100 text-green-600 font-semibold" : "text-gray-700 hover:bg-gray-100"}`}
              >
                Contact
              </NavLink>
         
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}