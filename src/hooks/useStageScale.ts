import { useEffect, useState } from 'react'
import { STAGE_HEIGHT, STAGE_WIDTH } from '@/constants/stage'

export interface StageSize {
  scale: number
  width: number
  height: number
}

function computeStageSize(): StageSize {
  const viewportWidth = window.innerWidth
  const viewportHeight = window.innerHeight
  const scale = Math.min(viewportWidth / STAGE_WIDTH, viewportHeight / STAGE_HEIGHT)
  return { scale, width: viewportWidth / scale, height: viewportHeight / scale }
}

export function useStageScale() {
  const [size, setSize] = useState(computeStageSize)

  useEffect(() => {
    const handleResize = () => setSize(computeStageSize())
    window.addEventListener('resize', handleResize)
    window.visualViewport?.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      window.visualViewport?.removeEventListener('resize', handleResize)
    }
  }, [])

  return size
}
