import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { BackButton } from '@/components/BackButton'
import { CheckButton } from '@/components/CheckButton'
import { LevelTitle } from '@/components/LevelTitle'
import { SoundButton } from '@/components/SoundButton'
import { Stage } from '@/components/Stage'
import { TOTAL_LEVELS } from '@/constants/levels'
import { ColorTile } from '@/features/play/components/ColorTile'
import { GridCell } from '@/features/play/components/GridCell'
import { HintArrow } from '@/features/play/components/HintArrow'
import { ProgressDots } from '@/features/play/components/ProgressDots'
import { RewardCard } from '@/features/play/components/RewardCard'
import {
  ALWAYS_HINT_LEVELS,
  CELL_GAP,
  CELL_SIZE,
  TILE_GAP,
  TILE_SIZE,
  TILES_TOP,
  WRONG_FLASH_MS,
  getCellPosition,
  getGridOrigin,
  getTilePosition,
  getTilesLeft,
} from '@/features/play/constants/playLayout'
import { useColorDrag } from '@/features/play/hooks/useColorDrag'
import { useLevelData } from '@/hooks/useLevelData'
import { useLevelStars } from '@/hooks/useLevelStars'
import { calculateStars } from '@/utils/calculateStars'
import { getLevelSound, MISTAKE_SOUND } from '@/constants/sounds'
import { playSound } from '@/utils/playSound'
import { MATH_FROM_LEVEL } from '@/constants/levels'

const DEFAULT_STORY = 'masha-and-the-bear'

export function PlayPage() {
  const params = useParams<{ storyName?: string; level?: string }>()
  const storyName = params.storyName || DEFAULT_STORY
  const level = Math.min(Math.max(Math.trunc(Number(params.level)) || 1, 1), TOTAL_LEVELS)

  return <PlayBoard key={`${storyName}-${level}`} storyName={storyName} level={level} />
}

interface PlayBoardProps {
  storyName: string
  level: number
}

function PlayBoard({ storyName, level }: PlayBoardProps) {
  const navigate = useNavigate()
  const { levelData } = useLevelData(level)
  const { getStars, completeLevel } = useLevelStars()
  const stageRef = useRef<HTMLDivElement>(null)

  const [paint, setPaint] = useState<Record<string, string>>({})
  const [mistakes, setMistakes] = useState(0)
  const [wrongCellIds, setWrongCellIds] = useState<string[]>([])

  const cells = levelData.grid.flat()
  const playableCells = cells.filter((cell) => !cell.isOut)
  const colorById = new Map(levelData.colors.map((color) => [color.id, color]))
  const isComplete = playableCells.every((cell) => paint[cell.id])
  const potentialStars = calculateStars(levelData.cellCount, levelData.cellCount + mistakes)

  const { drag, getTileHandlers } = useColorDrag({
    stageRef,
    onDrop: (colorId, cellId) => {
      setPaint((current) => ({ ...current, [cellId]: colorId }))
      setWrongCellIds((current) => current.filter((id) => id !== cellId))
    },
  })

  useEffect(() => {
    if (wrongCellIds.length === 0) return
    const timeoutId = window.setTimeout(() => {
      setPaint((current) => {
        const next = { ...current }
        for (const id of wrongCellIds) delete next[id]
        return next
      })
      setWrongCellIds([])
    }, WRONG_FLASH_MS)
    return () => window.clearTimeout(timeoutId)
  }, [wrongCellIds])

  const hintCellIndex = cells.findIndex((cell) => !cell.isOut && !paint[cell.id])
  const hintCell = hintCellIndex >= 0 ? cells[hintCellIndex] : null
  const hintColorIndex = hintCell ? levelData.colors.findIndex((color) => color.number === hintCell.number) : -1
  const isHintVisible = level <= ALWAYS_HINT_LEVELS && !drag && hintCell !== null && hintColorIndex >= 0

  function handleCheck() {
    if (!isComplete) return

    const wrongIds = playableCells
      .filter((cell) => colorById.get(paint[cell.id])?.number !== cell.number)
      .map((cell) => cell.id)

    if (wrongIds.length > 0) {
      setMistakes((count) => count + wrongIds.length)
      setWrongCellIds(wrongIds)
      playSound(MISTAKE_SOUND)
      return
    }

    const stars = completeLevel({
      storyName,
      level,
      correctAnswers: levelData.cellCount,
      totalAnswers: levelData.cellCount + mistakes,
    })
    navigate(`/bravo/${storyName}/${level}/${stars}`)
  }

  const draggedColor = drag ? colorById.get(drag.colorId) : undefined

  return (
    <Stage>
      <div ref={stageRef} className="absolute inset-0 font-display select-none">
        <BackButton
          onClick={() => navigate(`/levels/${storyName}`)}
          label="Înapoi la harta nivelurilor"
          className="absolute top-[44px] left-[32px]"
        />

        <LevelTitle level={level} className="absolute top-[39px] left-[146px] h-[83px] w-[370px]" />

        <ProgressDots
          totalLevels={TOTAL_LEVELS}
          currentLevel={level}
          isCompleted={(dotLevel) => dotLevel < level || getStars(storyName, dotLevel) > 0}
          className="absolute top-[53px] left-[516px] h-[54px] w-[652px] justify-center"
        />

        <SoundButton size="md" src={getLevelSound(level >= MATH_FROM_LEVEL)} className="absolute top-[40px] left-[1168px]" />

        <div className="absolute flex" style={{ left: getTilesLeft(levelData.colors.length), top: TILES_TOP, gap: TILE_GAP }}>
          {levelData.colors.map((color) => (
            <ColorTile
              key={color.id}
              hex={color.hex}
              number={color.number}
              aria-label={`Culoarea ${color.number}`}
              className="cursor-grab touch-none active:cursor-grabbing"
              {...getTileHandlers(color.id)}
            />
          ))}
        </div>

        <div className="absolute grid grid-cols-3" style={{ ...getGridOrigin(levelData.cellCount), gap: CELL_GAP }}>
          {cells.map((cell) =>
            cell.isOut ? (
              <div key={cell.id} className="h-[150px] w-[150px]" />
            ) : (
              <GridCell
                key={cell.id}
                id={cell.id}
                label={cell.label}
                paintHex={colorById.get(paint[cell.id])?.hex}
                isTarget={drag ? drag.overCellId === cell.id : isHintVisible && cell.id === hintCell?.id}
                isWrong={wrongCellIds.includes(cell.id)}
              />
            ),
          )}
        </div>

        {isHintVisible && (
          <HintArrow
            from={{
              x: getTilePosition(hintColorIndex, levelData.colors.length).left + TILE_SIZE / 2,
              y: getTilePosition(hintColorIndex, levelData.colors.length).top + TILE_SIZE + 14,
            }}
            to={{
              x: getCellPosition(hintCellIndex, levelData.cellCount).left + CELL_SIZE / 2,
              y: getCellPosition(hintCellIndex, levelData.cellCount).top - 12,
            }}
          />
        )}

        <RewardCard storyName={storyName} jarCount={potentialStars} className="absolute top-[160px] left-[824px]" />

        <CheckButton
          onClick={handleCheck}
          className="absolute top-[572px] left-[938px] h-[196px] w-[196px]"
        />

        {drag && draggedColor && (
          <ColorTile
            hex={draggedColor.hex}
            number={draggedColor.number}
            isLifted
            aria-hidden="true"
            className="pointer-events-none absolute z-10"
            style={{ left: drag.left, top: drag.top }}
          />
        )}
      </div>
    </Stage>
  )
}
