import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Quotation from './Quotation.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Quotation />
  </StrictMode>,
)
