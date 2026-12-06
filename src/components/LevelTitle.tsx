interface LevelTitleProps {
  level: number
  className?: string
}

export function LevelTitle({ level, className }: LevelTitleProps) {
  return (
    <h1
      className={`flex items-center justify-center rounded-full border-[8px] border-navy bg-sun text-[44px] leading-none font-bold text-navy ${className ?? ''}`}
    >
      Nivelul {level}
    </h1>
  )
}
