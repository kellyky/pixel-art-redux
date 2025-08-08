export default function ChooseGridSize ({ height, width, setHeight, setWidth, onSizeSubmit}) {
  const handleHeightChange = event => setHeight(Number(event.target.value))
  const handleWidthChange = event => setWidth(Number(event.target.value))
  return (
    <>
      <h2>Choose Grid Size</h2>

      <form id='sizePicker' onSubmit={onSizeSubmit}>
        Grid Height:
        <input
          type='number'
          id='inputHeight'
          name='height'
          min='1'
          value={height}
          onChange={handleHeightChange}
        />

        Grid Width:
        <input
          type='number'
          id='inputWidth'
          name='width'
          min='1'
          value={width}
          onChange={handleWidthChange}
        />
        <input type='submit'/>
      </form>

    </>
  )
}
