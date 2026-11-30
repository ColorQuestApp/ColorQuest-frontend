import { useEffect, useState } from 'react'
import { STAGE_HEIGHT, STAGE_WIDTH } from '@/constants/stage'

function computeScale() {
  return Math.min(window.innerWidth / STAGE_WIDTH, window.innerHeight / STAGE_HEIGHT)
}

export function useStageScale() {
  const [scale, setScale] = useState(computeScale)

  useEffect(() => {
    const handleResize = () => setScale(computeScale())
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return scale
}
