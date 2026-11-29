import { StarIcon } from '@/features/levelMap/components/StoryIllustrations'
import { VIEWBOX_HEIGHT, VIEWBOX_WIDTH, type LevelNodeConfig } from '@/features/levelMap/constants/levelPath'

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
  const leftPercent = `${(node.x / VIEWBOX_WIDTH) * 100}%`
  const topPercent = `${(node.y / VIEWBOX_HEIGHT) * 100}%`

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
      style={{ left: leftPercent, top: topPercent }}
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
          className={`relative flex h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 items-center justify-center rounded-full border-[3.5px] font-extrabold text-xl md:text-2xl shadow-md transition-all duration-200 ${
            isUnlocked
              ? 'cursor-pointer text-[#1F244B] hover:scale-110 active:scale-95'
              : 'cursor-not-allowed border-[#7C8B99] bg-[#DCE7D7] text-[#5C6978] opacity-85'
          } ${isCurrent ? 'scale-105 ring-4 ring-white shadow-lg' : ''}`}
        >
          <span>{node.level}</span>

          {!isUnlocked && (
            <span
              aria-hidden="true"
              className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border border-[#2D3154] bg-white text-[10px]"
            >
              🔒
            </span>
          )}
        </button>
      </div>

      {isCompleted && (
        <div className="mt-1 flex items-center gap-0.5 rounded-full border-2 border-[#2D3154] bg-white px-2 py-0.5 shadow-sm">
          {[1, 2, 3].map((index) => (
            <StarIcon key={index} filled={index <= stars} className="h-3.5 w-3.5 md:h-4 md:w-4" />
          ))}
        </div>
      )}
    </div>
  )
}
