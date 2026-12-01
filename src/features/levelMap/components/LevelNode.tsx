import { StarIcon } from '@/features/levelMap/components/StoryIllustrations'
import { type LevelNodeConfig } from '@/features/levelMap/constants/levelPath'

interface LevelNodeProps {
  node: LevelNodeConfig
  stars: number
  isUnlocked: boolean
  isCurrent: boolean
  onSelect: (level: number) => void
}

export function LevelNode({
  node,
  stars,
  isUnlocked,
  isCurrent,
  onSelect,
}: LevelNodeProps) {
  const isCompleted = stars > 0

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: node.x, top: node.y }}
    >
      <div className="relative flex items-center justify-center">
        {isCurrent && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-white/60 animate-ping"
          />
        )}

        <button
          type="button"
          disabled={!isUnlocked}
          onClick={() => onSelect(node.level)}
          aria-label={
            isUnlocked
              ? `Nivelul ${node.level}${isCompleted ? `, ${stars} din 3 stele` : ', deblocat'}`
              : `Nivelul ${node.level}, blocat`
          }
          style={
            isUnlocked
              ? {
                  background: `radial-gradient(circle at 35% 30%, ${node.gradientFrom}, ${node.gradientTo})`,
                  borderColor: node.borderColor,
                }
              : undefined
          }
          className={`relative flex h-[74px] w-[74px] items-center justify-center rounded-full border-[4px] font-display text-[30px] leading-none font-bold shadow-md transition-transform duration-200 ${
            isUnlocked
              ? 'cursor-pointer text-navy hover:scale-110 active:scale-95'
              : 'cursor-not-allowed border-[#7C8B99] bg-[#DCE7D7] text-[#5C6978] opacity-85'
          } ${isCurrent ? 'scale-105 ring-4 ring-white shadow-lg' : ''}`}
        >
          <span>{node.level}</span>

          {!isUnlocked && (
            <span
              aria-hidden="true"
              className="absolute -right-1 -top-1 flex h-[24px] w-[24px] items-center justify-center rounded-full border-2 border-navy bg-white text-[12px]"
            >
              🔒
            </span>
          )}
        </button>

        {isCompleted && (
          <div className="absolute top-full left-1/2 mt-[4px] flex -translate-x-1/2 items-center gap-[3px] rounded-full border-2 border-navy bg-white px-[8px] py-[2px] shadow-sm">
            {[1, 2, 3].map((index) => (
              <StarIcon key={index} filled={index <= stars} className="h-[16px] w-[16px]" />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
