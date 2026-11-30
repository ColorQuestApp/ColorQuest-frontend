import type { ReactNode } from 'react'
import { STAGE_HEIGHT, STAGE_WIDTH } from '@/constants/stage'
import { useStageScale } from '@/hooks/useStageScale'

interface StageProps {
  children: ReactNode
}

// Cadru fix 1280x800 (ca in Figma), scalat sa incapa pe orice tableta.
export function Stage({ children }: StageProps) {
  const scale = useStageScale()

  return (
    <div className="flex h-screen w-screen items-center justify-center overflow-hidden bg-cream">
      <div
        className="relative shrink-0 overflow-hidden bg-cream"
        style={{ width: STAGE_WIDTH, height: STAGE_HEIGHT, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  )
}