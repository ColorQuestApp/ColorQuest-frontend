interface ProgressDotsProps {
  totalLevels: number
  currentLevel: number
  isCompleted: (level: number) => boolean
  className?: string
}

export function ProgressDots({ totalLevels, currentLevel, isCompleted, className }: ProgressDotsProps) {
  return (
    <ol aria-label={`Nivelul ${currentLevel} din ${totalLevels}`} className={`flex items-center gap-[14px] ${className ?? ''}`}>
      {Array.from({ length: totalLevels }, (_, index) => {
        const level = index + 1
        let dotClass = 'h-[33px] w-[33px] border-[4px] bg-white'
        if (level === currentLevel) dotClass = 'h-[54px] w-[54px] border-[5px] bg-[#E8A3CC]'
        else if (isCompleted(level)) dotClass = 'h-[27px] w-[27px] border-[3px] bg-sun'

        return <li key={level} className={`rounded-full border-navy ${dotClass}`} />
      })}
    </ol>
  )
}
