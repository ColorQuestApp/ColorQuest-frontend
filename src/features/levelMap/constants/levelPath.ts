import { TOTAL_LEVELS } from '@/constants/levels'

export interface PathPoint {
  x: number
  y: number
}

export interface LevelNodeConfig extends PathPoint {
  level: number
  gradientFrom: string
  gradientTo: string
  borderColor: string
}

export const VIEWBOX_WIDTH = 1200
export const VIEWBOX_HEIGHT = 720

const NODE_PALETTES = [
  { gradientFrom: '#FFD1DC', gradientTo: '#FF9EBB', borderColor: '#F48FB1' },
  { gradientFrom: '#FFF1A8', gradientTo: '#FFD15C', borderColor: '#FBC02D' },
  { gradientFrom: '#DDF2C8', gradientTo: '#B7DE9E', borderColor: '#7CB342' },
  { gradientFrom: '#FFE2BA', gradientTo: '#F9C484', borderColor: '#FB8C00' },
  { gradientFrom: '#D4EEFF', gradientTo: '#9ED2F6', borderColor: '#42A5F5' },
  { gradientFrom: '#FFE79E', gradientTo: '#F9CC59', borderColor: '#FFB300' },
  { gradientFrom: '#E0F2CC', gradientTo: '#C1DFA4', borderColor: '#8BC34A' },
  { gradientFrom: '#E8D8FF', gradientTo: '#C9AEF5', borderColor: '#9575CD' },
  { gradientFrom: '#FFD8CC', gradientTo: '#FFAE96', borderColor: '#FF7043' },
  { gradientFrom: '#CCF5EE', gradientTo: '#8BE0D2', borderColor: '#26A69A' },
] as const

const LEVEL_POSITIONS: readonly PathPoint[] = [
  { x: 145, y: 175 },
  { x: 325, y: 155 },
  { x: 225, y: 340 },
  { x: 195, y: 530 },
  { x: 380, y: 585 },
  { x: 565, y: 565 },
  { x: 755, y: 555 },
  { x: 945, y: 475 },
  { x: 970, y: 295 },
  { x: 840, y: 190 },
]

export const REWARD_POSITION: PathPoint = { x: 685, y: 210 }

export const LEVEL_NODES: readonly LevelNodeConfig[] = Array.from(
  { length: TOTAL_LEVELS },
  (_, index) => {
    const point = LEVEL_POSITIONS[index] ?? LEVEL_POSITIONS[LEVEL_POSITIONS.length - 1]
    const palette = NODE_PALETTES[index % NODE_PALETTES.length]
    return {
      level: index + 1,
      x: point.x,
      y: point.y,
      ...palette,
    }
  },
)

function buildSmoothPath(points: readonly PathPoint[]): string {
  if (points.length === 0) return ''
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`

  const segments: string[] = [`M ${points[0].x} ${points[0].y}`]
  const tension = 0.22

  for (let index = 0; index < points.length - 1; index += 1) {
    const p0 = points[Math.max(0, index - 1)]
    const p1 = points[index]
    const p2 = points[index + 1]
    const p3 = points[Math.min(points.length - 1, index + 2)]

    const cp1x = p1.x + (p2.x - p0.x) * tension
    const cp1y = p1.y + (p2.y - p0.y) * tension
    const cp2x = p2.x - (p3.x - p1.x) * tension
    const cp2y = p2.y - (p3.y - p1.y) * tension

    segments.push(
      `C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x} ${p2.y}`,
    )
  }

  return segments.join(' ')
}

export const ROAD_PATH = buildSmoothPath([...LEVEL_POSITIONS, REWARD_POSITION])
