import { StrictMode } from 'react'
import { createRoot, type Root } from 'react-dom/client'

import './styles/index.css'
import App from './components/App.tsx'

const root: Root = createRoot(document.getElementById('root')!)

root.render(
  <StrictMode>
    <App />
  </StrictMode>,
)
