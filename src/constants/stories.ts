export interface StoryInfo {
  id: string
  title: string
}

export const DEMO_STORY_ID = 'masha-and-the-bear'

export const STORIES: Record<string, StoryInfo> = {
  [DEMO_STORY_ID]: {
    id: DEMO_STORY_ID,
    title: 'Masha și ursul',
  },
  bluey: {
    id: 'bluey',
    title: 'Bluey',
  },
  grizzy: {
    id: 'grizzy',
    title: 'Grizzy și lemingii',
  },
}
