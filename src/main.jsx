import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { FavoritesProvider } from './context/FavoritesContext.jsx'
import './index.css'

// a little message for anyone who opens the console
console.log(
  '%cWELCOME, SUMMONER',
  'color:#c8aa6e;font-size:28px;font-weight:bold;font-family:serif;text-shadow:0 0 8px #000'
)
console.log('%cSecrets: try the Konami code, click the logo 5 times, or star champions really fast.', 'color:#f0e6d2;font-size:13px')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <FavoritesProvider>
        <App />
      </FavoritesProvider>
    </BrowserRouter>
  </StrictMode>
)
