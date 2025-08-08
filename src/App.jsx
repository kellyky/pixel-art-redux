import { useState } from 'react'
import ColorPicker from './components/ColorPicker'
import ChooseGridSize from './components/ChooseGridSize'
import DesignCanvas from './components/DesignCanvas'
import './App.css'

function App() {
  const [height, setHeight] = useState('')
  const [width, setWidth] = useState('')
  const [color, setColor] = useState('#FFFFFF')
  const [grid, setGrid] = useState([])

  function handleSizeSubmit(event) {
    event.preventDefault()
    setGrid(
      Array.from({ length: height }, () => Array(width).fill(''))
    )
  }

  return (
    <>
      <h1>Pixel Art Maker!</h1>

      <ChooseGridSize
        height={height}
        width={width}
        setHeight={setHeight}
        setWidth={setWidth}
        onSizeSubmit={handleSizeSubmit}
      />
      <ColorPicker />
      <DesignCanvas />
    </>
  )
}

export default App
