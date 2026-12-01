import { GRID_COLUMNS } from '@/constants/levels'

export const TILE_SIZE = 118
export const TILE_GAP = 22
export const TILES_LEFT = 101
export const TILES_TOP = 137

export const CELL_SIZE = 150
export const CELL_GAP = 4
export const GRID_LEFT = 101
export const GRID_TOP = 385

export const ALWAYS_HINT_LEVELS = 2
export const WRONG_FLASH_MS = 900
export const DRAG_THRESHOLD_PX = 6
export const MIN_DROP_OVERLAP = 0.25

export function getTilePosition(index: number) {
  return { left: TILES_LEFT + index * (TILE_SIZE + TILE_GAP), top: TILES_TOP }
}

export function getCellPosition(index: number) {
  const column = index % GRID_COLUMNS
  const row = Math.floor(index / GRID_COLUMNS)
  return { left: GRID_LEFT + column * (CELL_SIZE + CELL_GAP), top: GRID_TOP + row * (CELL_SIZE + CELL_GAP) }
}
