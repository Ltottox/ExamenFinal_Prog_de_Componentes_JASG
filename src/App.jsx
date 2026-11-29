import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Tienda from './componentes/productos/Tienda'
import Formulario from './componentes/formulario/Formulario'

function App() {
  return (
    <div>
      <Tienda />
      <Formulario />
    </div>
  )
}

export default App