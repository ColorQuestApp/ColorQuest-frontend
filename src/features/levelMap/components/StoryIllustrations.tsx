import badgeLevel8Png from '@/assets/level-map/badge-level-8.png'
import flowerPinkPng from '@/assets/level-map/flower-pink.png'
import flowerWhitePng from '@/assets/level-map/flower-white.png'
import flowerYellowPng from '@/assets/level-map/flower-yellow.png'
import goalEllipseSvg from '@/assets/level-map/goal-ellipse.svg'
import roadBorderSvg from '@/assets/level-map/road-border.svg'
import roadDashesSvg from '@/assets/level-map/road-dashes.svg'
import roadFillSvg from '@/assets/level-map/road-fill.svg'
import sunSvg from '@/assets/level-map/sun.svg'
import treePng from '@/assets/level-map/tree.png'
import {
  formatCollectibleLabel,
  type CollectibleConfig,
  type PositionedAsset,
} from '@/features/levelMap/constants/storyThemes'

interface RewardPillProps {
  count: number
  collectible: CollectibleConfig
  className?: string
}

interface PositionedAssetsLayerProps {
  assets: readonly PositionedAsset[]
}

interface FinalLevelGoalProps {
  level: number
  rewards: number
  collectible: CollectibleConfig
  isUnlocked: boolean
  isCurrent: boolean
  onSelect: (level: number) => void
}

function renderPositionedAsset(asset: PositionedAsset) {
  if (asset.isVector) {
    return (
      <img
        key={asset.id}
        src={asset.src}
        alt=""
        width={asset.width}
        height={asset.height}
        className="absolute max-w-none"
        style={{ left: asset.left, top: asset.top }}
      />
    )
  }

  return (
    <img
      key={asset.id}
      src={asset.src}
      alt=""
      className="absolute object-contain"
      style={{ left: asset.left, top: asset.top, width: asset.width, height: asset.height }}
    />
  )
}

export function RewardPill({ count, collectible, className = '' }: RewardPillProps) {
  const earnedCount = Math.min(Math.max(Math.trunc(count), 0), 3)

  return (
    <div
      className={`flex h-[51px] w-[139px] items-center justify-center gap-[6px] rounded-[18px] border-[3px] border-navy bg-white px-[10px] ${className}`}
    >
      {Array.from({ length: earnedCount }, (_, index) => (
        <img
          key={index}
          src={collectible.src}
          alt=""
          aria-hidden="true"
          className={`select-none object-contain ${collectible.pillItemClassName}`}
        />
      ))}
    </div>
  )
}

export function LevelMapRoad() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <img
        src={roadBorderSvg}
        alt=""
        width={1007.22}
        height={585.001}
        className="absolute left-[101px] top-[137.77px] max-w-none"
      />
      <img
        src={roadFillSvg}
        alt=""
        width={993.218}
        height={571.001}
        className="absolute left-[108px] top-[144.77px] max-w-none"
      />
      <img
        src={roadDashesSvg}
        alt=""
        width={936.12}
        height={513.951}
        className="absolute left-[136.55px] top-[173.3px] max-w-none"
      />
    </div>
  )
}

export function LevelMapBackdrop({ assets }: PositionedAssetsLayerProps) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {assets.map(renderPositionedAsset)}
      <img
        src={sunSvg}
        alt=""
        width={176}
        height={186}
        className="absolute left-[762px] top-[177px] max-w-none"
      />
    </div>
  )
}

export function LevelMapDecorations({ assets }: PositionedAssetsLayerProps) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <img
        src={treePng}
        alt=""
        className="absolute left-[36px] top-[637px] h-[153px] w-[131px] object-cover"
      />
      <img
        src={flowerYellowPng}
        alt=""
        className="absolute left-[80px] top-[424px] h-[44px] w-[44px] object-cover"
      />
      <img
        src={flowerWhitePng}
        alt=""
        className="absolute left-[1194px] top-[401px] h-[60px] w-[60px] object-cover"
      />
      <img
        src={flowerPinkPng}
        alt=""
        className="absolute left-[1131px] top-[595px] h-[46px] w-[46px] object-cover"
      />
      {assets.map(renderPositionedAsset)}
    </div>
  )
}

export function FinalLevelGoal({
  level,
  rewards,
  collectible,
  isUnlocked,
  isCurrent,
  onSelect,
}: FinalLevelGoalProps) {
  const isCompleted = rewards > 0
  const rewardLabel = formatCollectibleLabel(rewards, collectible)

  return (
    <>
      <button
        type="button"
        disabled={!isUnlocked}
        onClick={() => onSelect(level)}
        aria-label={
          isUnlocked
            ? `Nivelul ${level}${isCompleted ? `, ${rewardLabel}` : ', deblocat'}`
            : `Nivelul ${level}, blocat`
        }
        className={`absolute left-[804px] top-[221px] z-10 h-[99px] w-[93px] transition-transform duration-200 ${
          isUnlocked ? 'cursor-pointer hover:scale-105 active:scale-95' : 'cursor-not-allowed'
        } ${isCurrent ? 'scale-105' : ''}`}
      >
        <img
          src={goalEllipseSvg}
          alt=""
          aria-hidden="true"
          width={93}
          height={99}
          className="block max-w-none"
        />
        <img
          src={collectible.src}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute object-contain"
          style={{
            left: collectible.goalLeft,
            top: collectible.goalTop,
            width: collectible.goalWidth,
            height: collectible.goalHeight,
          }}
        />

        {isCompleted && (
          <div className="pointer-events-none absolute left-1/2 top-full mt-[4px] -translate-x-1/2">
            <RewardPill count={rewards} collectible={collectible} />
          </div>
        )}
      </button>

      <img
        src={badgeLevel8Png}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[936px] top-[227px] z-10 h-[44px] w-[44px] object-cover"
      />
    </>
  )
}
