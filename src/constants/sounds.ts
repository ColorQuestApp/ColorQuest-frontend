import alegePovesteaSound from '@/assets/sounds/alege-povestea.mp3'
import bravoBluey1Sound from '@/assets/sounds/bravo-bluey-1.mp3'
import bravoBluey2Sound from '@/assets/sounds/bravo-bluey-2.mp3'
import bravoBluey3Sound from '@/assets/sounds/bravo-bluey-3.mp3'
import bravoGrizzy1Sound from '@/assets/sounds/bravo-grizzy-1.mp3'
import bravoGrizzy2Sound from '@/assets/sounds/bravo-grizzy-2.mp3'
import bravoGrizzy3Sound from '@/assets/sounds/bravo-grizzy-3.mp3'
import bravoMasha1Sound from '@/assets/sounds/bravo-masha-1.mp3'
import bravoMasha2Sound from '@/assets/sounds/bravo-masha-2.mp3'
import bravoMasha3Sound from '@/assets/sounds/bravo-masha-3.mp3'
import gataBlueySound from '@/assets/sounds/gata-bluey.mp3'
import gataGrizzySound from '@/assets/sounds/gata-grizzy.mp3'
import gataMashaSound from '@/assets/sounds/gata-masha.mp3'
import greselaSound from '@/assets/sounds/greseala.mp3'
import nivelAdunariSound from '@/assets/sounds/nivel-adunari.mp3'
import nivelSound from '@/assets/sounds/nivel.mp3'
import startSound from '@/assets/sounds/start.mp3'
import { DEMO_STORY_ID } from '@/constants/stories'

export const START_SOUND = startSound
export const STORY_SELECTION_SOUND = alegePovesteaSound
export const MISTAKE_SOUND = greselaSound

// Pe nivelurile cu adunari copilul primeste alta explicatie
export function getLevelSound(withMath: boolean): string {
  return withMath ? nivelAdunariSound : nivelSound
}

// Cate un sunet pentru 1, 2 si 3 recompense
const BRAVO_SOUNDS: Record<string, [string, string, string]> = {
  [DEMO_STORY_ID]: [bravoMasha1Sound, bravoMasha2Sound, bravoMasha3Sound],
  bluey: [bravoBluey1Sound, bravoBluey2Sound, bravoBluey3Sound],
  grizzy: [bravoGrizzy1Sound, bravoGrizzy2Sound, bravoGrizzy3Sound],
}

const GATA_SOUNDS: Record<string, string> = {
  [DEMO_STORY_ID]: gataMashaSound,
  bluey: gataBlueySound,
  grizzy: gataGrizzySound,
}

function getStoryId(storyName: string | undefined): string {
  return storyName && Object.hasOwn(BRAVO_SOUNDS, storyName) ? storyName : DEMO_STORY_ID
}

export function getBravoSound(storyName: string | undefined, rewardCount: number): string {
  const index = Math.min(Math.max(rewardCount, 1), 3) - 1
  return BRAVO_SOUNDS[getStoryId(storyName)][index]
}

export function getGataSound(storyName: string | undefined): string {
  return GATA_SOUNDS[getStoryId(storyName)]
}