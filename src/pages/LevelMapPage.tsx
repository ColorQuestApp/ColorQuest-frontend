import { useNavigate, useParams } from 'react-router'
import { BackButton } from '@/components/BackButton'
import { Stage } from '@/components/Stage'
import { TOTAL_LEVELS } from '@/constants/levels'
import { DEMO_STORY_ID, STORIES } from '@/constants/stories'
import { LevelNode } from '@/features/levelMap/components/LevelNode'
import {
  FinalLevelGoal,
  LevelMapBackdrop,
  LevelMapDecorations,
  LevelMapRoad,
} from '@/features/levelMap/components/StoryIllustrations'
import { FINAL_LEVEL, getLevelNodes } from '@/features/levelMap/constants/levelPath'
import { getLevelMapStoryTheme } from '@/features/levelMap/constants/storyThemes'
import { useLevelStars } from '@/hooks/useLevelStars'

export function LevelMapPage() {
  const { storyName } = useParams<{ storyName?: string }>()
  const navigate = useNavigate()
  const { getStars } = useLevelStars()

  const activeStoryId = storyName && Object.hasOwn(STORIES, storyName) ? storyName : DEMO_STORY_ID
  const storyTitle = STORIES[activeStoryId]?.title ?? STORIES[DEMO_STORY_ID].title
  const storyTheme = getLevelMapStoryTheme(activeStoryId)
  const levelNodes = getLevelNodes(activeStoryId)

  const rewardsByLevel = Array.from({ length: TOTAL_LEVELS }, (_, index) =>
    getStars(activeStoryId, index + 1),
  )
  const completedCount = rewardsByLevel.filter((rewards) => rewards > 0).length
  const firstUnfinishedIndex = rewardsByLevel.findIndex((rewards) => rewards === 0)
  const currentLevel =
    firstUnfinishedIndex === -1 ? Math.max(1, TOTAL_LEVELS) : firstUnfinishedIndex + 1
  const allCompleted = TOTAL_LEVELS > 0 && completedCount === TOTAL_LEVELS

  const finalLevelIndex = FINAL_LEVEL - 1
  const finalLevelRewards = rewardsByLevel[finalLevelIndex] ?? 0
  const isFinalUnlocked = finalLevelIndex === 0 || (rewardsByLevel[finalLevelIndex - 1] ?? 0) > 0
  const isFinalCurrent = isFinalUnlocked && FINAL_LEVEL === currentLevel && !allCompleted

  function handleSelectLevel(level: number) {
    navigate(`/play/${activeStoryId}/${level}`)
  }

  return (
    <Stage backgroundClassName="bg-[#C3DBC1]">
      <main
        aria-label={`Harta nivelelor pentru ${storyTitle}`}
        className="relative h-full w-full select-none font-display"
      >
        <BackButton
          onClick={() => navigate('/alege-povestea')}
          label="Înapoi la alegerea poveștii"
          className="absolute left-[32px] top-[28px]"
        />

        <LevelMapBackdrop assets={storyTheme.backdropAssets} />
        <LevelMapRoad />
        <LevelMapDecorations assets={storyTheme.foregroundAssets} />

        {levelNodes.map((node, index) => {
          const rewards = rewardsByLevel[index] ?? 0
          const isUnlocked = index === 0 || (rewardsByLevel[index - 1] ?? 0) > 0
          const isCurrent = isUnlocked && node.level === currentLevel && !allCompleted

          return (
            <LevelNode
              key={node.level}
              node={node}
              rewards={rewards}
              collectible={storyTheme.collectible}
              isUnlocked={isUnlocked}
              isCurrent={isCurrent}
              onSelect={handleSelectLevel}
            />
          )
        })}

        <FinalLevelGoal
          level={FINAL_LEVEL}
          rewards={finalLevelRewards}
          collectible={storyTheme.collectible}
          isUnlocked={isFinalUnlocked}
          isCurrent={isFinalCurrent}
          onSelect={handleSelectLevel}
        />

        {finalLevelRewards === 0 && (
          <button
            type="button"
            onClick={() => handleSelectLevel(currentLevel)}
            className="absolute left-[1008px] top-[696px] z-20 flex h-[76px] w-[240px] cursor-pointer items-center justify-center gap-[16px] rounded-[22px] border-[4px] border-navy bg-[#DCD3EC] text-[36px] leading-none font-bold text-navy shadow-[0_6px_0_#1F3A5F] transition hover:brightness-[0.98] active:translate-y-[4px] active:shadow-[0_2px_0_#1F3A5F]"
          >
            <span>Continuă</span>
            <svg
              viewBox="0 0 32 32"
              width={30}
              height={30}
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M5 16H26M26 16L17 7M26 16L17 25"
                stroke="#1F3A5F"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
      </main>
    </Stage>
  )
}
