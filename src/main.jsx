import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import HotelRateAgent from './HotelRateAgent.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HotelRateAgent />
  </StrictMode>,
)
