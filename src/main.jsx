import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import Menu from './user/utilities/menu.jsx'
import "../../node_modules/bootstrap/dist/css/bootstrap.min.css"
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Menu/>
    <BrowserRouter>
    <App />
    </BrowserRouter>
  </StrictMode>
)
