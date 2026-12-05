import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/noto-sans'
import '@fontsource-variable/noto-serif'
import '@fontsource-variable/noto-serif/wght-italic.css'
import './index.css'
import ActivitiesPage from './pages/ActivitiesPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ActivitiesPage />
  </StrictMode>,
)
