import dogBluePng from '@/assets/images/gata/bluey/dog-blue.png'
import dogOrangePng from '@/assets/images/gata/bluey/dog-orange.png'
import starPng from '@/assets/images/gata/bluey/star.png'
import lemmingBluePng from '@/assets/images/gata/grizzy/lemming-blue.png'
import lemmingPurplePng from '@/assets/images/gata/grizzy/lemming-purple.png'
import lemonPng from '@/assets/images/gata/grizzy/lemon.png'
import bearSvg from '@/assets/level-map/bear.svg'
import honeyJarPng from '@/assets/level-map/honey-jar.png'
import lemmingGreenSvg from '@/assets/level-map/lemming-green.svg'
import mashaSvg from '@/assets/level-map/masha.svg'
import treePng from '@/assets/level-map/tree.png'
import { DEMO_STORY_ID } from '@/constants/stories'

export interface PositionedAsset {
  id: string
  src: string
  left: number
  top: number
  width: number
  height: number
  isVector?: boolean
}

export interface CollectibleConfig {
  src: string
  goalLeft: number
  goalTop: number
  goalWidth: number
  goalHeight: number
  pillItemClassName: string
  singularLabel: string
  pluralLabel: string
}

export interface LevelMapStoryTheme {
  backdropAssets: readonly PositionedAsset[]
  foregroundAssets: readonly PositionedAsset[]
  collectible: CollectibleConfig
}

const STORY_THEMES: Record<string, LevelMapStoryTheme> = {
  [DEMO_STORY_ID]: {
    backdropAssets: [
      { id: 'bear', src: bearSvg, left: 515, top: 31, width: 216, height: 220, isVector: true },
    ],
    foregroundAssets: [
      { id: 'tree-top-right', src: treePng, left: 980, top: 61, width: 197, height: 230 },
      { id: 'masha', src: mashaSvg, left: 616, top: 373, width: 159, height: 194, isVector: true },
    ],
    collectible: {
      src: honeyJarPng,
      goalLeft: 13,
      goalTop: 6,
      goalWidth: 67,
      goalHeight: 78,
      pillItemClassName: 'h-[34px] w-auto',
      singularLabel: '1 borcan cu miere',
      pluralLabel: 'borcane cu miere',
    },
  },
  bluey: {
    backdropAssets: [
      { id: 'dog-orange', src: dogOrangePng, left: 536, top: 32, width: 160, height: 190 },
    ],
    foregroundAssets: [
      { id: 'tree-top-right', src: treePng, left: 980, top: 61, width: 197, height: 230 },
      { id: 'dog-blue', src: dogBluePng, left: 546, top: 325, width: 188, height: 223 },
    ],
    collectible: {
      src: starPng,
      goalLeft: 5,
      goalTop: 3,
      goalWidth: 83,
      goalHeight: 83,
      pillItemClassName: 'h-[32px] w-[32px]',
      singularLabel: '1 stea',
      pluralLabel: 'stele',
    },
  },
  grizzy: {
    backdropAssets: [],
    foregroundAssets: [
      { id: 'lemming-blue', src: lemmingBluePng, left: 656, top: 61, width: 148, height: 148 },
      { id: 'lemming-purple', src: lemmingPurplePng, left: 1060, top: 112, width: 134, height: 137 },
      { id: 'tree-center-top', src: treePng, left: 524, top: 198, width: 159, height: 186 },
      {
        id: 'lemming-green',
        src: lemmingGreenSvg,
        left: 552,
        top: 430,
        width: 128,
        height: 135,
        isVector: true,
      },
    ],
    collectible: {
      src: lemonPng,
      goalLeft: -2,
      goalTop: 15,
      goalWidth: 89,
      goalHeight: 70,
      pillItemClassName: 'h-[25px] w-auto',
      singularLabel: '1 lămâie',
      pluralLabel: 'lămâi',
    },
  },
}

export function getLevelMapStoryTheme(storyId: string): LevelMapStoryTheme {
  return Object.hasOwn(STORY_THEMES, storyId)
    ? STORY_THEMES[storyId]
    : STORY_THEMES[DEMO_STORY_ID]
}

export function formatCollectibleLabel(count: number, collectible: CollectibleConfig): string {
  return count === 1 ? collectible.singularLabel : `${count} ${collectible.pluralLabel}`
}
