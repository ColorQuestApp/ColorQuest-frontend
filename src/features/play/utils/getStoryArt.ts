import { DEMO_STORY_ID } from '@/constants/stories'
import { GATA_STORIES, type GataStory } from '@/features/gata/constants/gataStories'

// Povestile care nu au inca desene primesc Masha si ursul
export function getStoryArt(storyName: string): GataStory {
  return GATA_STORIES[Object.hasOwn(GATA_STORIES, storyName) ? storyName : DEMO_STORY_ID]
}
