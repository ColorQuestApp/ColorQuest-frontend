import { GRID_COLUMNS } from '@/constants/levels'

export const LEFT_COLUMN_CENTER = 412
export const CONTENT_TOP = 160

export const TILE_SIZE = 118
export const TILE_GAP = 22
export const TILES_TOP = CONTENT_TOP

export const CELL_SIZE = 150
export const CELL_GAP = 4

export const GRID_TOP = TILES_TOP + TILE_SIZE + 110
export const GRID_MAX_BOTTOM = 768

export function getGridOrigin(cellCount: number) {
  const usedColumns = Math.min(Math.max(cellCount, 1), GRID_COLUMNS)
  const usedWidth = usedColumns * CELL_SIZE + (usedColumns - 1) * CELL_GAP
  const usedRows = Math.ceil(Math.max(cellCount, 1) / GRID_COLUMNS)
  const usedHeight = usedRows * CELL_SIZE + (usedRows - 1) * CELL_GAP
  return {
    left: LEFT_COLUMN_CENTER - usedWidth / 2,
    top: Math.min(GRID_TOP, GRID_MAX_BOTTOM - usedHeight),
  }
}

export const ALWAYS_HINT_LEVELS = 2
export const WRONG_FLASH_MS = 900
export const DRAG_THRESHOLD_PX = 6
export const MIN_DROP_OVERLAP = 0.25

export function getTilesLeft(tileCount: number) {
  const rowWidth = tileCount * TILE_SIZE + Math.max(tileCount - 1, 0) * TILE_GAP
  return LEFT_COLUMN_CENTER - rowWidth / 2
}

export function getTilePosition(index: number, tileCount: number) {
  return { left: getTilesLeft(tileCount) + index * (TILE_SIZE + TILE_GAP), top: TILES_TOP }
}

export function getCellPosition(index: number, cellCount: number) {
  const origin = getGridOrigin(cellCount)
  const column = index % GRID_COLUMNS
  const row = Math.floor(index / GRID_COLUMNS)
  return { left: origin.left + column * (CELL_SIZE + CELL_GAP), top: origin.top + row * (CELL_SIZE + CELL_GAP) }
}
