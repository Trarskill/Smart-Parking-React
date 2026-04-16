import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' // Підключення основних стилів
import App from './App.jsx' // Підключення Головного компонента

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)