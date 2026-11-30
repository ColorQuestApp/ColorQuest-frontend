import { BrowserRouter, Route, Routes } from 'react-router'
import { GataMashaPage } from '@/pages/GataMashaPage'
import { HomePage } from '@/pages/HomePage'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/gata-masha" element={<GataMashaPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  )
}