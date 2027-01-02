import { useNavigate } from 'react-router'
import { StoryCard } from '@/features/story-selection/components/StoryCard'
import { SoundButton } from '@/components/SoundButton'
import { Stage } from '@/components/Stage'
import cloudImage from '@/assets/images/cloud.png'
import { DEMO_STORY_ID } from '@/constants/stories'
import { STORY_SELECTION_SOUND } from '@/constants/sounds'

export function StorySelectionPage() {
  const navigate = useNavigate()

  return (
    <Stage backgroundClassName="bg-[#F2EFDF]">
      <main className="relative flex h-full w-full flex-col items-center px-6 py-6">
        {/* Nori decorativi */}
        <img
          src={cloudImage}
          alt=""
          aria-hidden="true"
          className="absolute left-[5%] top-[8%] w-[301px]"
        />

        <img
          src={cloudImage}
          alt=""
          aria-hidden="true"
          className="absolute right-[8%] top-[12%] w-[150px]"
        />

        {/* Buton sunet */}
        <div className="absolute right-8 top-6 z-20">
          <SoundButton size="md" src={STORY_SELECTION_SOUND} />
        </div>

        {/* Titlu */}
        <h1 className="z-10 mb-8 text-[42px] font-bold text-navy">
          Alege povestea
        </h1>

        {/* Cardurile poveștilor */}
        <div className="relative z-10 flex w-full flex-wrap items-center justify-center gap-8">
          <StoryCard
            title="Masha și ursul"
            type="masha"
            onPlay={() => navigate(`/levels/${DEMO_STORY_ID}`)}
          />

          <StoryCard
            title="Bluey"
            type="bluey"
            onPlay={() => navigate('/levels/bluey')}
          />

          <StoryCard
            title="Grizzy și Lemingii"
            type="grizzy"
            onPlay={() => navigate('/levels/grizzy')}
          />
        </div>
      </main>
    </Stage>
  )
}