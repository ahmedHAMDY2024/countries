import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import flagstore from './redux/store.js'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Countery } from './componant/Countery.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={flagstore}>
      <App />
    </Provider>
  </StrictMode>
)
