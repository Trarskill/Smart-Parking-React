import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' // Підключення основних стилів
import App from './App.jsx' // Підключення Головного компонента

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

console.log(`Фронтенд запущено у режимі ${import.meta.env.MODE || 'development'}`)
console.log(`Доступний на порту: 5173`)