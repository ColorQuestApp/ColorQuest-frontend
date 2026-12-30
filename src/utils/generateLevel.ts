import { COLORS, type PaletteColor } from '@/constants/colors'
import {
  GRID_COLUMNS,
  GRID_ROWS,
  MATH_FROM_LEVEL, 
  MAX_CELLS,
  MAX_COLORS,
  MIN_CELLS,
  MIN_COLORS,
  TOTAL_LEVELS,
} from '@/constants/levels'
import { randomInt, shuffle } from '@/utils/random'

export interface LevelColor extends PaletteColor {
  number: number
}

export type LevelCell =
  | { id: string; isOut: false; number: number; label: string }
  | { id: string; isOut: true; number: null }

export interface LevelData {
  level: number
  cellCount: number
  colors: LevelColor[]
  grid: LevelCell[][]
}

function makeLabel(number: number, withMath: boolean): string {
  if (!withMath || number < 2) return String(number)
  const first = randomInt(1, number - 1)
  return `${first}+${number - first}`
}

function clampLevel(level: number): number {
  return Math.min(Math.max(Math.trunc(level) || 1, 1), TOTAL_LEVELS)
}

export function getCellCount(level: number): number {
  const steps = MAX_CELLS - MIN_CELLS + 1
  return MIN_CELLS + Math.floor(((clampLevel(level) - 1) * steps) / TOTAL_LEVELS)
}

function buildGrid(numbers: number[], withMath: boolean): LevelCell[][] { 
  return Array.from({ length: GRID_ROWS }, (_row, row) =>
    Array.from({ length: GRID_COLUMNS }, (_column, column): LevelCell => {
      const index = row * GRID_COLUMNS + column
      const id = `cell-${index}`
      return index < numbers.length
        ? { id, isOut: false, number: numbers[index], label: makeLabel(numbers[index], withMath) }
        : { id, isOut: true, number: null }
    }),
  )
}

export function generateLevel(requestedLevel: number): LevelData {
  const level = clampLevel(requestedLevel)
  const cellCount = getCellCount(level)
  const colorCount = randomInt(MIN_COLORS, Math.min(MAX_COLORS, cellCount))

  const colors = shuffle(COLORS)
    .slice(0, colorCount)
    .map((color, index) => ({ ...color, number: index + 1 }))

  const numbers = Array.from({ length: cellCount }, (_, index) =>
    index < colorCount ? index + 1 : randomInt(1, colorCount),
  )

  const withMath = level >= MATH_FROM_LEVEL // NOU
  return { level, cellCount, colors, grid: buildGrid(shuffle(numbers), withMath) } 
}