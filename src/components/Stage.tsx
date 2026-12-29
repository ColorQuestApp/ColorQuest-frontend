import type { CSSProperties, ReactNode } from 'react'
import { STAGE_HEIGHT, STAGE_WIDTH } from '@/constants/stage'
import { useStageScale } from '@/hooks/useStageScale'

interface StageProps {
  children: ReactNode
  backgroundClassName?: string
  backdrop?: ReactNode
  align?: 'center' | 'bottom'
}

// Cadru fix 1280x800 (ca in Figma), scalat sa incapa pe orice tableta.
export function Stage({
  children,
  backgroundClassName = 'bg-cream',
  backdrop,
  align = 'center',
}: StageProps) {
  const { scale, width, height } = useStageScale()
  const left = (width - STAGE_WIDTH) / 2
  const top = align === 'bottom' ? height - STAGE_HEIGHT : (height - STAGE_HEIGHT) / 2
  const bottomGap = height - top - STAGE_HEIGHT

  return (
    <div className={`fixed inset-0 overflow-hidden ${backgroundClassName}`}>
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={
          { width, height, transform: `scale(${scale})`, '--stage-bottom-gap': `${bottomGap}px` } as CSSProperties
        }
      >
        {backdrop}
        <div className="absolute" style={{ left, top, width: STAGE_WIDTH, height: STAGE_HEIGHT }}>
          {children}
        </div>
      </div>
    </div>
  )
}
