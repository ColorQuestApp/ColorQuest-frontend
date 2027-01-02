import bearImage from '@/assets/images/bear.png'
import dogBlueImage from '@/assets/images/gata/bluey/dog-blue.png'
import dogOrangeImage from '@/assets/images/gata/bluey/dog-orange.png'
import starImage from '@/assets/images/gata/bluey/star.png'
import lemmingBlueImage from '@/assets/images/gata/grizzy/lemming-blue.png'
import lemmingPurpleImage from '@/assets/images/gata/grizzy/lemming-purple.png'
import lemonImage from '@/assets/images/gata/grizzy/lemon.png'
import honeyJarImage from '@/assets/images/honey-jar.png'
import mashaImage from '@/assets/images/masha.png'
import { DEMO_STORY_ID } from '@/constants/stories'

interface GataImage {
  src: string
  height: number
}

export interface GataStory {
  left: GataImage
  right: GataImage
  collectible: GataImage
}

export const GATA_STORIES: Record<string, GataStory> = {
  [DEMO_STORY_ID]: {
    left: { src: mashaImage, height: 285 },
    right: { src: bearImage, height: 252 },
    collectible: { src: honeyJarImage, height: 121 },
  },
  bluey: {
    left: { src: dogBlueImage, height: 285 },
    right: { src: dogOrangeImage, height: 270 },
    collectible: { src: starImage, height: 115 },
  },
  grizzy: {
    left: { src: lemmingBlueImage, height: 250 },
    right: { src: lemmingPurpleImage, height: 250 },
    collectible: { src: lemonImage, height: 92 },
  },
}
