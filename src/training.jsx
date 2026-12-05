import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/noto-sans'
import '@fontsource-variable/noto-serif'
import '@fontsource-variable/noto-serif/wght-italic.css'
import './index.css'
import TrainingPage from './pages/TrainingPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TrainingPage />
  </StrictMode>,
)
