import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' // Import indispensable
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter> {/* On entoure l'App ici pour activer les liens */}
      <App />
    </BrowserRouter>
  </StrictMode>,
)
