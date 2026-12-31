import dogBlueImage from '@/assets/images/dog-blue.png'
import dogOrangeImage from '@/assets/images/dog-orange.png'
import starImage from '@/assets/images/star.png'
import lemmingBlueImage from '@/assets/images/lemming-blue.png'
import lemmingPurpleImage from '@/assets/images/lemming-purple.png'
import lemonImage from '@/assets/images/lemon.png'
import honeyJarImage from '@/assets/images/honey-jar.png'
import { DEMO_STORY_ID } from '@/constants/stories'

interface BravoCharacter {
  src: string
  width: string
}

export interface BravoStory {
  left: BravoCharacter
  right: BravoCharacter
  reward: {
    src: string
    one: string
    many: string
  }
}

export const BRAVO_STORIES: Record<string, BravoStory> = {
  [DEMO_STORY_ID]: {
    left: { src: '/masha1.png', width: '19%' },
    right: { src: '/bear1.png', width: '21%' },
    reward: { src: honeyJarImage, one: 'borcan cu miere', many: 'borcane cu miere' },
  },
  bluey: {
    left: { src: dogBlueImage, width: '17%' },
    right: { src: dogOrangeImage, width: '17%' },
    reward: { src: starImage, one: 'stea norocoasă', many: 'stele norocoase' },
  },
  grizzy: {
    left: { src: lemmingBlueImage, width: '15%' },
    right: { src: lemmingPurpleImage, width: '15%' },
    reward: { src: lemonImage, one: 'lămâie gustoasă', many: 'lămâi gustoase' },
  },
}

export function getBravoStory(storyName: string | undefined): BravoStory {
  return BRAVO_STORIES[storyName && Object.hasOwn(BRAVO_STORIES, storyName) ? storyName : DEMO_STORY_ID]
}
