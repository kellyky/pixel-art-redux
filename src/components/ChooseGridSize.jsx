export default function ChooseGridSize () {
  function handleChange(event) {}

  return (
    <>
      <h2>Choose Grid Size</h2>

      <form id='sizePicker'>
        Grid Height:
        <input
          type='number'
          id='inputHeight'
          name='height'
          min='1'
          value='1'
          onChange={handleChange}
        />

        Grid Width:
        <input
          type='number'
          id='inputWidth'
          name='width'
          min='1'
          value='1'
          onChange={handleChange}
        />
        <input type='submit'/>
      </form>

    </>
  )
}
