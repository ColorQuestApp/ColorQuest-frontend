import { useNavigate, useParams } from 'react-router'
import { TOTAL_LEVELS } from '@/constants/levels'
import { DEMO_STORY_ID, STORIES } from '@/constants/stories'
import { LevelNode } from '@/features/levelMap/components/LevelNode'
import {
  BearIllustration,
  HoneyJarReward,
  MashaIllustration,
  MeadowFlower,
  MeadowSparkle,
  StarIcon,
  TreeIllustration,
} from '@/features/levelMap/components/StoryIllustrations'
import {
  LEVEL_NODES,
  REWARD_POSITION,
  ROAD_PATH,
  VIEWBOX_HEIGHT,
  VIEWBOX_WIDTH,
} from '@/features/levelMap/constants/levelPath'
import { useLevelStars } from '@/hooks/useLevelStars'

export function LevelMapPage() {
  const { storyName } = useParams<{ storyName?: string }>()
  const navigate = useNavigate()
  const { getStars } = useLevelStars()

  const activeStoryId = storyName && storyName in STORIES ? storyName : DEMO_STORY_ID
  const storyTitle = STORIES[activeStoryId]?.title ?? STORIES[DEMO_STORY_ID].title

  const starsByLevel = LEVEL_NODES.map((node) => getStars(activeStoryId, node.level))
  const completedCount = starsByLevel.filter((stars) => stars > 0).length
  const totalStars = starsByLevel.reduce((sum, stars) => sum + stars, 0)
  const firstUnfinishedIndex = starsByLevel.findIndex((stars) => stars === 0)
  const currentLevel =
    firstUnfinishedIndex === -1 ? TOTAL_LEVELS : LEVEL_NODES[firstUnfinishedIndex].level
  const allCompleted = completedCount === TOTAL_LEVELS

  function handleSelectLevel(level: number) {
    navigate(`/play/${activeStoryId}/${level}`)
  }

  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#BFD9BA] p-3 sm:p-5">
      {/* Top HUD Bar */}
      <header className="z-20 mb-2 flex w-full max-w-6xl items-center justify-between gap-3">
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="cursor-pointer rounded-xl border-2 border-[#2D3154] bg-white/90 px-3 py-1.5 text-sm font-bold text-[#1F244B] shadow-sm transition hover:bg-white"
          >
            ← Acasă
          </button>
          <h1 className="rounded-xl border-2 border-[#2D3154] bg-white/85 px-3.5 py-1.5 text-sm sm:text-base font-extrabold text-[#1F244B] shadow-sm">
            {storyTitle}
          </h1>
        </div>

        <div className="flex items-center gap-1.5 rounded-xl border-2 border-[#2D3154] bg-white/90 px-3 py-1.5 text-sm font-extrabold text-[#1F244B] shadow-sm">
          <StarIcon filled className="h-4 w-4 sm:h-5 sm:w-5" />
          <span>
            {totalStars} / {TOTAL_LEVELS * 3}
          </span>
        </div>
      </header>

      {/* Responsive 1200x720 Map Stage */}
      <section
        aria-label={`Harta nivelelor pentru ${storyTitle}`}
        className="relative w-full max-w-6xl aspect-[5/3] select-none"
      >
        {/* Winding Road SVG */}
        <svg
          viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <path
            d={ROAD_PATH}
            fill="none"
            stroke="#D6AE66"
            strokeWidth="66"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={ROAD_PATH}
            fill="none"
            stroke="#F3D699"
            strokeWidth="56"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={ROAD_PATH}
            fill="none"
            stroke="#FFFDF7"
            strokeWidth="4"
            strokeDasharray="14 14"
            strokeLinecap="round"
          />
        </svg>

        {/* Decorative Meadow Elements */}
        <div className="pointer-events-none absolute left-[42%] top-[16%] -translate-x-1/2 -translate-y-1/2">
          <BearIllustration className="h-20 w-20 sm:h-28 sm:w-28 md:h-36 md:w-36 drop-shadow-sm" />
        </div>

        <div className="pointer-events-none absolute left-[46%] top-[53%] -translate-x-1/2 -translate-y-1/2">
          <MashaIllustration className="h-20 w-16 sm:h-28 sm:w-24 md:h-36 md:w-28 drop-shadow-sm" />
        </div>

        <div className="pointer-events-none absolute left-[90%] top-[18%] -translate-x-1/2 -translate-y-1/2">
          <TreeIllustration className="h-20 w-20 sm:h-28 sm:w-28 md:h-36 md:w-36" />
        </div>

        <div className="pointer-events-none absolute left-[8%] top-[84%] -translate-x-1/2 -translate-y-1/2">
          <TreeIllustration className="h-14 w-14 sm:h-20 sm:w-20 md:h-24 md:w-24" />
        </div>

        <div className="pointer-events-none absolute left-[10%] top-[53%] -translate-x-1/2 -translate-y-1/2">
          <MeadowSparkle className="h-6 w-6 sm:h-8 sm:w-8" />
        </div>

        <div className="pointer-events-none absolute left-[92%] top-[62%] -translate-x-1/2 -translate-y-1/2">
          <MeadowFlower className="h-6 w-6 sm:h-9 sm:w-9" />
        </div>

        <div className="pointer-events-none absolute left-[86%] top-[82%] -translate-x-1/2 -translate-y-1/2">
          <MeadowSparkle className="h-5 w-5 sm:h-7 sm:w-7" />
        </div>

        {/* Final Honey Jar Goal */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
          style={{
            left: `${(REWARD_POSITION.x / VIEWBOX_WIDTH) * 100}%`,
            top: `${(REWARD_POSITION.y / VIEWBOX_HEIGHT) * 100}%`,
          }}
        >
          <HoneyJarReward
            unlocked={allCompleted}
            completedCount={completedCount}
            totalLevels={TOTAL_LEVELS}
          />
        </div>

        {/* 10 Level Nodes */}
        {LEVEL_NODES.map((node, index) => {
          const stars = starsByLevel[index]
          const isUnlocked = index === 0 || starsByLevel[index - 1] > 0
          const isCurrent = isUnlocked && node.level === currentLevel && !allCompleted

          return (
            <LevelNode
              key={node.level}
              node={node}
              stars={stars}
              isUnlocked={isUnlocked}
              isCurrent={isCurrent}
              onSelect={handleSelectLevel}
            />
          )
        })}

        {/* Continue Button */}
        <button
          type="button"
          onClick={() => handleSelectLevel(currentLevel)}
          className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 z-20 flex cursor-pointer items-center gap-2 rounded-xl border-[2.5px] border-[#2D3154] bg-[#CFC5EA] px-4 py-2 sm:px-6 sm:py-2.5 text-sm sm:text-base font-extrabold text-[#1F244B] shadow-md transition hover:scale-105 hover:bg-[#C2B6E4] active:scale-95"
        >
          <span>{allCompleted ? 'Joacă din nou' : 'Continuă'}</span>
          <span aria-hidden="true">→</span>
        </button>
      </section>
    </main>
  )
}
