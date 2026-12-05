import { TOTAL_LEVELS } from '@/constants/levels'

export interface LevelNodeConfig {
  level: number
  left: number
  top: number
  size: number
  gradientMid: string
  gradientOuter: string
  pillOffsetY: number
}

// Coordonatele exacte din Figma (frame 23:1098 suprapus peste 23:1081 cu offset +50px, +61px)
export const ROAD_LEVEL_NODES: readonly LevelNodeConfig[] = [
  {
    level: 1,
    left: 59,
    top: 162,
    size: 130,
    gradientMid: '#FFC5D9',
    gradientOuter: '#FF9EC1',
    pillOffsetY: -2,
  },
  {
    level: 2,
    left: 363,
    top: 132,
    size: 139,
    gradientMid: '#FFF1A6',
    gradientOuter: '#FFD359',
    pillOffsetY: -5,
  },
  {
    level: 3,
    left: 208,
    top: 381,
    size: 129,
    gradientMid: '#DCEFCB',
    gradientOuter: '#B2D89A',
    pillOffsetY: -4,
  },
  {
    level: 4,
    left: 272,
    top: 556,
    size: 129,
    gradientMid: '#FFE3C2',
    gradientOuter: '#F6BF82',
    pillOffsetY: -4,
  },
  {
    level: 5,
    left: 551,
    top: 605,
    size: 129,
    gradientMid: '#D9EEFF',
    gradientOuter: '#9FD0F4',
    pillOffsetY: -4,
  },
  {
    level: 6,
    left: 839,
    top: 595,
    size: 119,
    gradientMid: '#FFF0AD',
    gradientOuter: '#FBD163',
    pillOffsetY: -4,
  },
  {
    level: 7,
    left: 936,
    top: 373,
    size: 115,
    gradientMid: '#E0F2CE',
    gradientOuter: '#BDDE9F',
    pillOffsetY: -4,
  },
] as const

export const FINAL_LEVEL = TOTAL_LEVELS
export const LEVEL_NODES: readonly LevelNodeConfig[] = ROAD_LEVEL_NODES.slice(
  0,
  Math.max(0, FINAL_LEVEL - 1),
)
