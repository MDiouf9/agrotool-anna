import { useState } from 'react'

import './App.css'
import Header from './Components/Header'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header title="AgroTool" />
      <div>
        <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      </div>
      
    </>
  )
}

export default App
