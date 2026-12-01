import { STAGE_HEIGHT, STAGE_WIDTH } from '@/constants/stage'

interface HintArrowProps {
  from: { x: number; y: number }
  to: { x: number; y: number }
}

export function HintArrow({ from, to }: HintArrowProps) {
  const path = `M ${from.x} ${from.y} C ${from.x} ${from.y + 70}, ${to.x} ${to.y - 90}, ${to.x} ${to.y}`
  const head = `M ${to.x - 13} ${to.y - 12} L ${to.x} ${to.y} L ${to.x + 13} ${to.y - 12}`

  return (
    <svg
      viewBox={`0 0 ${STAGE_WIDTH} ${STAGE_HEIGHT}`}
      className="pointer-events-none absolute inset-0 h-full w-full animate-pulse"
      aria-hidden="true"
    >
      <path d={path} stroke="#1F3A5F" strokeWidth={4} strokeDasharray="1 9" strokeLinecap="round" fill="none" />
      <path d={head} stroke="#1F3A5F" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )
}
