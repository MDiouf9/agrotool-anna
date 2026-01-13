import logoagrotool from '../assets/agro_tool/agro_tool-removebg-preview.png'

export default function Header() {
  return (
    <header className="bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-12"> {/* Hauteur réduite pour top menu */}
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img src={logoagrotool} alt="AgroTool" className="h-6 w-auto" /> {/* Logo plus petit */}
            <span className="font-bold text-gray-800 text-sm">AgroTool</span>
          </div>

          {/* Menu central */}
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#" className="text-gray-700 hover:text-green-600">Accueil</a>
            <a href="#" className="text-gray-700 hover:text-green-600">Produits</a>
            <a href="#" className="text-gray-700 hover:text-green-600">Contact</a>
          </nav>

          {/* Bouton shop */}
          <div>
            <a href="#" className="inline-flex items-center rounded-md bg-green-600 text-white px-3 py-1.5 text-sm hover:bg-green-700">Shop</a>
          </div>
        </div>
      </div>
    </header>
  )
}
