import { useState } from 'react'
import ColorPicker from './components/ColorPicker'
import ChooseGridSize from './components/ChooseGridSize'
import DesignCanvas from './components/DesignCanvas'
import './App.css'

function App() {
  const [count, setCount] = useState(0)


  return (
    <>
      <h1>Pixel Art Maker!</h1>

      <ChooseGridSize />
      <ColorPicker />
      <DesignCanvas />
    </>
  )
}

export default App
