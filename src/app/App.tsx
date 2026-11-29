import { BrowserRouter, Route, Routes } from 'react-router'
import { HomePage } from '@/pages/HomePage'
import { LevelMapPage } from '@/pages/LevelMapPage'
import { LevelPlayPlaceholderPage } from '@/pages/LevelPlayPlaceholderPage'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/levels" element={<LevelMapPage />} />
        <Route path="/levels/:storyName" element={<LevelMapPage />} />
        <Route path="/play/:storyName/:level" element={<LevelPlayPlaceholderPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  )
}
