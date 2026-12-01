import { BrowserRouter, Route, Routes } from 'react-router'
import { GataMashaPage } from '@/pages/GataMashaPage'
import { HomePage } from '@/pages/HomePage'
import { LevelCompletePage } from '@/pages/Bravo'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/gata-masha" element={<GataMashaPage />} />
        <Route path="/bravo/:jarCount" element={<LevelCompletePage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  )
}