
import './App.css'
import NAVPAR from './componant/NavPar'
import Search from './componant/Search'
import Flag from './componant/Flags'
import { useSelector } from 'react-redux'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Countery } from './componant/Countery'
function App() {
  const modeSelector=useSelector((stat)=>stat.mode)
  useEffect(()=>{
    modeSelector=='white'
    ?document.body.classList.add('whiteApp')
    :document.body.classList.remove('whiteApp')
    
  },[modeSelector])
  return (
    <div >
      <NAVPAR/>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Search/>}/>
        </Routes>
        <Routes>
          <Route path='/' element={<Flag/>}/>
          <Route path='/Countery' element={<Countery />}/>
             
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
