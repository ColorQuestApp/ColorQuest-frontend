import { RewardPill } from '@/features/levelMap/components/StoryIllustrations'
import type { LevelNodeConfig } from '@/features/levelMap/constants/levelPath'
import { formatCollectibleLabel, type CollectibleConfig } from '@/features/levelMap/constants/storyThemes'

interface LevelNodeProps {
  node: LevelNodeConfig
  rewards: number
  collectible: CollectibleConfig
  isUnlocked: boolean
  isCurrent: boolean
  onSelect: (level: number) => void
}

export function LevelNode({
  node,
  rewards,
  collectible,
  isUnlocked,
  isCurrent,
  onSelect,
}: LevelNodeProps) {
  const isCompleted = rewards > 0
  const borderColor = isCompleted ? '#E89D24' : '#1F3A5F'
  const rewardLabel = formatCollectibleLabel(rewards, collectible)

  return (
    <div
      className="absolute z-10"
      style={{
        left: node.left,
        top: node.top,
        width: node.size,
        height: node.size,
      }}
    >
      <button
        type="button"
        disabled={!isUnlocked}
        onClick={() => onSelect(node.level)}
        aria-label={
          isUnlocked
            ? `Nivelul ${node.level}${isCompleted ? `, ${rewardLabel}` : ', deblocat'}`
            : `Nivelul ${node.level}, blocat`
        }
        style={{
          background: `radial-gradient(circle at 42% 32%, #FFFFFF 0%, ${node.gradientMid} 52%, ${node.gradientOuter} 100%)`,
          borderColor,
        }}
        className={`relative flex h-full w-full items-center justify-center rounded-full border-[6px] font-display text-[58px] leading-none font-bold text-navy shadow-[0_6px_12px_rgba(31,58,95,0.18)] transition-transform duration-200 ${
          isUnlocked
            ? 'cursor-pointer opacity-100 hover:scale-105 active:scale-95'
            : 'cursor-not-allowed opacity-65'
        } ${isCurrent ? 'ring-0' : ''}`}
      >
        <span>{node.level}</span>
      </button>

      {isCompleted && (
        <div
          className="pointer-events-none absolute left-1/2 -translate-x-1/2"
          style={{ top: node.size + node.pillOffsetY }}
        >
          <RewardPill count={rewards} collectible={collectible} />
        </div>
      )}
    </div>
  )
}
