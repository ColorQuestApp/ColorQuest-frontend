import { TOTAL_LEVELS } from '@/constants/levels'
import { STAGE_HEIGHT, STAGE_WIDTH } from '@/constants/stage'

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

interface CubicSegment {
  p0: PathPoint
  cp1: PathPoint
  cp2: PathPoint
  p1: PathPoint
}

interface SamplePoint extends PathPoint {
  distance: number
}

export const VIEWBOX_WIDTH = STAGE_WIDTH
export const VIEWBOX_HEIGHT = STAGE_HEIGHT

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

export const REWARD_POSITION: PathPoint = { x: 770, y: 225 }

const ROAD_CONTROL_POINTS: readonly PathPoint[] = [
  { x: 140, y: 205 },
  { x: 245, y: 295 },
  { x: 165, y: 445 },
  { x: 225, y: 595 },
  { x: 430, y: 645 },
  { x: 675, y: 640 },
  { x: 920, y: 615 },
  { x: 1090, y: 495 },
  { x: 1085, y: 310 },
  { x: 935, y: 215 },
  REWARD_POSITION,
]

const REWARD_CLEARANCE_PX = 170
const SAMPLES_PER_SEGMENT = 50

function buildCubicSegments(points: readonly PathPoint[]): CubicSegment[] {
  const tension = 0.22
  const segments: CubicSegment[] = []

  for (let index = 0; index < points.length - 1; index += 1) {
    const p0 = points[Math.max(0, index - 1)]
    const p1 = points[index]
    const p2 = points[index + 1]
    const p3 = points[Math.min(points.length - 1, index + 2)]

    segments.push({
      p0: p1,
      cp1: {
        x: p1.x + (p2.x - p0.x) * tension,
        y: p1.y + (p2.y - p0.y) * tension,
      },
      cp2: {
        x: p2.x - (p3.x - p1.x) * tension,
        y: p2.y - (p3.y - p1.y) * tension,
      },
      p1: p2,
    })
  }

  return segments
}

function formatSvgPath(points: readonly PathPoint[], segments: readonly CubicSegment[]): string {
  if (points.length === 0) return ''
  const parts = [`M ${points[0].x} ${points[0].y}`]

  for (const seg of segments) {
    parts.push(
      `C ${seg.cp1.x.toFixed(1)} ${seg.cp1.y.toFixed(1)}, ${seg.cp2.x.toFixed(1)} ${seg.cp2.y.toFixed(1)}, ${seg.p1.x} ${seg.p1.y}`,
    )
  }

  return parts.join(' ')
}

function evaluateCubic(segment: CubicSegment, t: number): PathPoint {
  const u = 1 - t
  const uu = u * u
  const tt = t * t

  return {
    x:
      uu * u * segment.p0.x +
      3 * uu * t * segment.cp1.x +
      3 * u * tt * segment.cp2.x +
      tt * t * segment.p1.x,
    y:
      uu * u * segment.p0.y +
      3 * uu * t * segment.cp1.y +
      3 * u * tt * segment.cp2.y +
      tt * t * segment.p1.y,
  }
}

function buildArcSamples(start: PathPoint, segments: readonly CubicSegment[]): SamplePoint[] {
  const samples: SamplePoint[] = [{ ...start, distance: 0 }]
  let totalDistance = 0
  let previous: PathPoint = start

  for (const segment of segments) {
    for (let step = 1; step <= SAMPLES_PER_SEGMENT; step += 1) {
      const point = evaluateCubic(segment, step / SAMPLES_PER_SEGMENT)
      totalDistance += Math.hypot(point.x - previous.x, point.y - previous.y)
      samples.push({ ...point, distance: totalDistance })
      previous = point
    }
  }

  return samples
}

function pointAtDistance(samples: readonly SamplePoint[], targetDistance: number): PathPoint {
  for (let index = 1; index < samples.length; index += 1) {
    if (samples[index].distance >= targetDistance) {
      const prev = samples[index - 1]
      const curr = samples[index]
      const span = curr.distance - prev.distance || 1
      const ratio = (targetDistance - prev.distance) / span

      return {
        x: Math.round(prev.x + (curr.x - prev.x) * ratio),
        y: Math.round(prev.y + (curr.y - prev.y) * ratio),
      }
    }
  }

  const last = samples[samples.length - 1]
  return { x: Math.round(last.x), y: Math.round(last.y) }
}

const ROAD_SEGMENTS = buildCubicSegments(ROAD_CONTROL_POINTS)
const ROAD_SAMPLES = buildArcSamples(ROAD_CONTROL_POINTS[0], ROAD_SEGMENTS)
const TOTAL_ROAD_LENGTH = ROAD_SAMPLES[ROAD_SAMPLES.length - 1]?.distance ?? 0

export const ROAD_PATH = formatSvgPath(ROAD_CONTROL_POINTS, ROAD_SEGMENTS)

export function buildLevelNodes(totalLevels: number): readonly LevelNodeConfig[] {
  const count = Math.max(0, Math.trunc(totalLevels))
  if (count === 0) return []

  const usableLength = Math.max(0, TOTAL_ROAD_LENGTH - REWARD_CLEARANCE_PX)

  return Array.from({ length: count }, (_, index) => {
    const distance = count === 1 ? 0 : (index / (count - 1)) * usableLength
    const point = pointAtDistance(ROAD_SAMPLES, distance)
    const palette = NODE_PALETTES[index % NODE_PALETTES.length]

    return {
      level: index + 1,
      x: point.x,
      y: point.y,
      ...palette,
    }
  })
}

export const LEVEL_NODES: readonly LevelNodeConfig[] = buildLevelNodes(TOTAL_LEVELS)
