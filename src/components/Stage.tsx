import type { ReactNode } from 'react'
import { STAGE_HEIGHT, STAGE_WIDTH } from '@/constants/stage'
import { useStageScale } from '@/hooks/useStageScale'

interface StageProps {
  children: ReactNode
  backgroundClassName?: string
}

// Cadru fix 1280x800 (ca in Figma), scalat sa incapa pe orice tableta.
export function Stage({ children, backgroundClassName = 'bg-cream' }: StageProps) {
  const scale = useStageScale()

  return (
    <div
      className={`flex h-screen w-screen items-center justify-center overflow-hidden ${backgroundClassName}`}
    >
      <div
        className={`relative shrink-0 overflow-hidden ${backgroundClassName}`}
        style={{ width: STAGE_WIDTH, height: STAGE_HEIGHT, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  )
}
