import { useNavigate, useParams } from 'react-router'
import { SoundButton } from '@/components/SoundButton'
import { Stage } from '@/components/Stage'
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
    firstUnfinishedIndex === -1 ? Math.max(1, TOTAL_LEVELS) : LEVEL_NODES[firstUnfinishedIndex].level
  const allCompleted = TOTAL_LEVELS > 0 && completedCount === TOTAL_LEVELS

  function handleSelectLevel(level: number) {
    navigate(`/play/${activeStoryId}/${level}`)
  }

  return (
    <Stage backgroundClassName="bg-[#BFD9BA]">
      <main
        aria-label={`Harta nivelelor pentru ${storyTitle}`}
        className="relative h-full w-full select-none font-display"
      >
        {/* Top HUD Bar */}
        <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-[32px] pt-[24px]">
          <div className="pointer-events-auto flex items-center gap-[14px]">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex h-[56px] cursor-pointer items-center rounded-2xl border-[4px] border-navy bg-white px-[20px] text-[22px] font-bold text-navy shadow-sm transition hover:bg-cream active:scale-95"
            >
              ← Acasă
            </button>
            <h1 className="flex h-[56px] items-center rounded-2xl border-[4px] border-navy bg-sun px-[24px] text-[24px] font-bold text-navy shadow-sm">
              {storyTitle}
            </h1>
          </div>

          <div className="pointer-events-auto flex items-center gap-[16px]">
            <div className="flex h-[56px] items-center gap-[8px] rounded-2xl border-[4px] border-navy bg-white px-[20px] text-[24px] font-bold text-navy shadow-sm">
              <StarIcon filled className="h-[26px] w-[26px]" />
              <span>
                {totalStars} / {TOTAL_LEVELS * 3}
              </span>
            </div>
            <SoundButton size="md" />
          </div>
        </header>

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
            strokeWidth="74"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={ROAD_PATH}
            fill="none"
            stroke="#F3D699"
            strokeWidth="62"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={ROAD_PATH}
            fill="none"
            stroke="#FFFDF7"
            strokeWidth="4"
            strokeDasharray="16 16"
            strokeLinecap="round"
          />
        </svg>

        {/* Figma Characters & Meadow Decorations */}
        <div className="pointer-events-none absolute left-[450px] top-[110px]">
          <BearIllustration className="h-[175px] w-auto drop-shadow-sm" />
        </div>

        <div className="pointer-events-none absolute left-[475px] top-[340px]">
          <MashaIllustration className="h-[195px] w-auto drop-shadow-sm" />
        </div>

        <div className="pointer-events-none absolute left-[1135px] top-[150px]">
          <TreeIllustration className="h-[135px] w-[120px]" />
        </div>

        <div className="pointer-events-none absolute left-[28px] top-[630px]">
          <TreeIllustration className="h-[125px] w-[110px]" />
        </div>

        <div className="pointer-events-none absolute left-[76px] top-[410px]">
          <MeadowSparkle className="h-[34px] w-[34px]" />
        </div>

        <div className="pointer-events-none absolute left-[1165px] top-[565px]">
          <MeadowFlower className="h-[40px] w-[40px]" />
        </div>

        <div className="pointer-events-none absolute left-[345px] top-[440px]">
          <MeadowFlower className="h-[34px] w-[34px]" />
        </div>

        <div className="pointer-events-none absolute left-[840px] top-[425px]">
          <MeadowSparkle className="h-[32px] w-[32px]" />
        </div>

        {/* Final Honey Jar Goal */}
        <div
          className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
          style={{ left: REWARD_POSITION.x, top: REWARD_POSITION.y }}
        >
          <HoneyJarReward
            unlocked={allCompleted}
            completedCount={completedCount}
            totalLevels={TOTAL_LEVELS}
          />
        </div>

        {/* Dynamic Level Nodes (driven by TOTAL_LEVELS) */}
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
          className="absolute bottom-[24px] right-[32px] z-20 flex h-[64px] cursor-pointer items-center gap-[10px] rounded-2xl border-[4px] border-navy bg-lavender px-[28px] text-[24px] font-bold text-navy shadow-md transition hover:scale-105 active:scale-95"
        >
          <span>{allCompleted ? 'Joacă din nou' : 'Continuă'}</span>
          <span aria-hidden="true">→</span>
        </button>
      </main>
    </Stage>
  )
}
