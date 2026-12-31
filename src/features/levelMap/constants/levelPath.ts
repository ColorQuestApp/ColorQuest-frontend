import { TOTAL_LEVELS } from '@/constants/levels'
import { DEMO_STORY_ID } from '@/constants/stories'

export interface LevelNodeConfig {
  level: number
  left: number
  top: number
  size: number
  gradientMid: string
  gradientOuter: string
  pillOffsetY: number
}

interface NodePosition {
  left: number
  top: number
  size: number
  pillOffsetY: number
}

const NODE_GRADIENTS = [
  { gradientMid: '#FFC5D9', gradientOuter: '#FF9EC1' },
  { gradientMid: '#FFF1A6', gradientOuter: '#FFD359' },
  { gradientMid: '#DCEFCB', gradientOuter: '#B2D89A' },
  { gradientMid: '#FFE3C2', gradientOuter: '#F6BF82' },
  { gradientMid: '#D9EEFF', gradientOuter: '#9FD0F4' },
  { gradientMid: '#FFF0AD', gradientOuter: '#FBD163' },
  { gradientMid: '#E0F2CE', gradientOuter: '#BDDE9F' },
] as const

// Coordonatele exacte din Figma (overlay frame suprapus peste Android Expanded cu offset +50px, +61px)
const STORY_NODE_POSITIONS: Record<string, readonly NodePosition[]> = {
  [DEMO_STORY_ID]: [
    { left: 59, top: 162, size: 130, pillOffsetY: -2 },
    { left: 363, top: 132, size: 139, pillOffsetY: -5 },
    { left: 208, top: 381, size: 129, pillOffsetY: -4 },
    { left: 272, top: 556, size: 129, pillOffsetY: -4 },
    { left: 551, top: 605, size: 129, pillOffsetY: -4 },
    { left: 839, top: 595, size: 119, pillOffsetY: -4 },
    { left: 936, top: 373, size: 115, pillOffsetY: -4 },
  ],
  bluey: [
    { left: 59, top: 162, size: 130, pillOffsetY: -1 },
    { left: 363, top: 132, size: 139, pillOffsetY: -6 },
    { left: 214, top: 345, size: 129, pillOffsetY: -6 },
    { left: 283, top: 552, size: 131, pillOffsetY: -6 },
    { left: 530, top: 595, size: 129, pillOffsetY: -4 },
    { left: 839, top: 595, size: 119, pillOffsetY: -4 },
    { left: 936, top: 373, size: 115, pillOffsetY: -4 },
  ],
  grizzy: [
    { left: 59, top: 162, size: 130, pillOffsetY: -1 },
    { left: 363, top: 132, size: 139, pillOffsetY: -5 },
    { left: 214, top: 373, size: 129, pillOffsetY: -6 },
    { left: 279, top: 563, size: 129, pillOffsetY: 0 },
    { left: 531, top: 595, size: 129, pillOffsetY: -5 },
    { left: 826, top: 595, size: 129, pillOffsetY: -5 },
    { left: 915, top: 345, size: 129, pillOffsetY: -4 },
  ],
}

export const FINAL_LEVEL = TOTAL_LEVELS

export function getLevelNodes(storyId: string): readonly LevelNodeConfig[] {
  const positions = Object.hasOwn(STORY_NODE_POSITIONS, storyId)
    ? STORY_NODE_POSITIONS[storyId]
    : STORY_NODE_POSITIONS[DEMO_STORY_ID]

  return positions.slice(0, Math.max(0, FINAL_LEVEL - 1)).map((position, index) => ({
    level: index + 1,
    ...position,
    ...NODE_GRADIENTS[index % NODE_GRADIENTS.length],
  }))
}

export const LEVEL_NODES: readonly LevelNodeConfig[] = getLevelNodes(DEMO_STORY_ID)
