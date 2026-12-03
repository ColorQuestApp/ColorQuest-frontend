import { BrowserRouter, Route, Routes } from 'react-router'
import { GataMashaPage } from '@/pages/GataMashaPage'
import { HomePage } from '@/pages/HomePage'
import { LevelCompletePage } from '@/pages/Bravo'
import { PlayPage } from '@/pages/PlayPage'
import { StorySelectionPage } from '@/pages/StorySelectionPage'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/gata-masha" element={<GataMashaPage />} />
        <Route path="/bravo/:storyName/:level/:jarCount" element={<LevelCompletePage />} />
        <Route path="/play/:storyName/:level" element={<PlayPage />} />
        <Route path="/alege-povestea" element={<StorySelectionPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  )
}