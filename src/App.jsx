import React from 'react'
import Titulo from './components/Titulo'
import ResistorCalculator from './components/ResistorCalculator'

function App() {
  return (
    <div className='negro'>
      <Titulo/>
      <div className='container-fluid'>
        <ResistorCalculator />
      </div>
    </div>
  )
}

export default App
