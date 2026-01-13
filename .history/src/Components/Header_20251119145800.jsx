import logoagrotool from '../assets/agro_tool/agro_tool-removebg-preview.png'
export default function Header() {
  return (
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-3 items-center h-16">
          <div className="justify-self-start flex items-center gap-2">
            <img src={logoagrotool} alt="AgroTool" className="h-10 w-auto" />
          </div>
          <div className="justify-self-center">
            <nav className="flex items-center gap-6">
              <a href="#" className="text-gray-700 hover:text-green-600">Accueil</a>
              <a href="#" className="text-gray-700 hover:text-green-600">Produits</a>
              <a href="#" className="text-gray-700 hover:text-green-600">Contact</a>
                 <a href="#" className="text-gray-700 hover:text-green-600">A propos</a>
            </nav>
          </div>
          <div className="justify-self-end">
            <a href="#" className="inline-flex items-center rounded-md bg-green-600 text-white px-4 py-2 hover:bg-green-700">Shop</a>
          </div>
        </div>
      </div>
    </header>
  )
}