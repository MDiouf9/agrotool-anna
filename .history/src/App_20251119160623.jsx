

import './App.css'
import Header from './Components/Header'
import { Routes, Route } from 'react-router-dom'
import Accueille from './Pages/Accueille'
import Produits from './Pages/Produits'
import Contact from './Pages/Contact'
import Apropos from './Pages/Apropos'

function App() {
 

  return (
    <>
      <Header />
      <main className="p-6">
        <Routes>
          <Route path="/" element={<Accueille />} />
          <Route path="/produits" element={<Produits />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/apropos" element={<Apropos />} />
        </Routes>
      </main>
    </>
  )
}

export default App
