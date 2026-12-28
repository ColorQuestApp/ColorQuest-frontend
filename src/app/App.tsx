import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { LevelCompletePage } from '@/pages/Bravo'
import { GataPage } from '@/pages/GataPage'
import { HomePage } from '@/pages/HomePage'
import { LevelMapPage } from '@/pages/LevelMapPage'
import { PlayPage } from '@/pages/PlayPage'
import { StorySelectionPage } from '@/pages/StorySelectionPage'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/levels" element={<LevelMapPage />} />
        <Route path="/levels/:storyName" element={<LevelMapPage />} />
        <Route path="/gata/:storyName" element={<GataPage />} />
        <Route path="/gata-masha" element={<Navigate to="/gata/masha-and-the-bear" replace />} />
        <Route path="/bravo/:storyName/:level/:jarCount" element={<LevelCompletePage />} />
        <Route path="/play/:storyName/:level" element={<PlayPage />} />
        <Route path="/alege-povestea" element={<StorySelectionPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  )
}
