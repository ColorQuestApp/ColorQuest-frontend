import badgeLevel8Png from '@/assets/level-map/badge-level-8.png'
import bearSvg from '@/assets/level-map/bear.svg'
import flowerPinkPng from '@/assets/level-map/flower-pink.png'
import flowerWhitePng from '@/assets/level-map/flower-white.png'
import flowerYellowPng from '@/assets/level-map/flower-yellow.png'
import goalEllipseSvg from '@/assets/level-map/goal-ellipse.svg'
import honeyJarPng from '@/assets/level-map/honey-jar.png'
import mashaSvg from '@/assets/level-map/masha.svg'
import roadBorderSvg from '@/assets/level-map/road-border.svg'
import roadDashesSvg from '@/assets/level-map/road-dashes.svg'
import roadFillSvg from '@/assets/level-map/road-fill.svg'
import sunSvg from '@/assets/level-map/sun.svg'
import treePng from '@/assets/level-map/tree.png'

interface JarRewardPillProps {
  jars: number
  className?: string
}

interface HoneyJarGoalProps {
  level: number
  jars: number
  isUnlocked: boolean
  isCurrent: boolean
  onSelect: (level: number) => void
}

export function JarRewardPill({ jars, className = '' }: JarRewardPillProps) {
  const earnedJars = Math.min(Math.max(Math.trunc(jars), 0), 3)

  return (
    <div
      className={`flex h-[51px] w-[139px] items-center justify-center gap-[10px] rounded-[18px] border-[3px] border-navy bg-white px-[14px] ${className}`}
    >
      {Array.from({ length: earnedJars }, (_, index) => (
        <img
          key={index}
          src={honeyJarPng}
          alt=""
          aria-hidden="true"
          className="h-[34px] w-auto select-none object-contain"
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

export function LevelMapBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <img
        src={bearSvg}
        alt=""
        width={216}
        height={220}
        className="absolute left-[515px] top-[31px] max-w-none"
      />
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

export function LevelMapDecorations() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <img
        src={treePng}
        alt=""
        className="absolute left-[980px] top-[61px] h-[230px] w-[197px] object-cover"
      />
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
      <img
        src={mashaSvg}
        alt=""
        width={159}
        height={194}
        className="absolute left-[616px] top-[373px] max-w-none"
      />
    </div>
  )
}

export function HoneyJarGoal({
  level,
  jars,
  isUnlocked,
  isCurrent,
  onSelect,
}: HoneyJarGoalProps) {
  const isCompleted = jars > 0
  const jarLabel = jars === 1 ? '1 borcan cu miere' : `${jars} borcane cu miere`

  return (
    <>
      <button
        type="button"
        disabled={!isUnlocked}
        onClick={() => onSelect(level)}
        aria-label={
          isUnlocked
            ? `Nivelul ${level}${isCompleted ? `, ${jarLabel}` : ', deblocat'}`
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
          src={honeyJarPng}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-[13px] top-[6px] h-[78px] w-[67px] object-cover"
        />

        {isCompleted && (
          <div className="pointer-events-none absolute left-1/2 top-full mt-[4px] -translate-x-1/2">
            <JarRewardPill jars={jars} />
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
