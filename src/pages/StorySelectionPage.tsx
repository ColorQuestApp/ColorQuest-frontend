
import { useNavigate } from 'react-router'
import { StoryCard } from '@/features/story-selection/components/StoryCard'
import { SoundButton } from '@/components/SoundButton'
import { Stage } from '@/components/Stage'
import cloudImage from '@/assets/images/cloud.png'

export function StorySelectionPage() {
  const navigate = useNavigate()

  const handlePlay = () => {
    navigate('/levels/masha-and-the-bear')
  }

  return (
    <Stage backgroundClassName="bg-[#F2EFDF]">
      <main className="relative flex h-full w-full flex-col items-center px-6 py-6">
        {/* Norul din stanga */}
        <img
          src={cloudImage}
          alt=""
          aria-hidden="true"
          className="absolute left-0 top-[65px] z-0 h-[120px] w-[301px] object-fill"
        />

        {/* Norul din dreapta */}
        <img
          src={cloudImage}
          alt=""
          aria-hidden="true"
          className="absolute right-[190px] top-[65px] z-0 h-[60px] w-[150px] object-fill"
        />

        {/* Butonul de sunet */}
        <div className="absolute right-8 top-8 z-20">
          <SoundButton size="md" />
        </div>

        {/* Titlul paginii */}
        <h1 className="relative z-10 mt-4 rounded-full border-[10px] border-navy bg-[#FFD13F] px-12 py-5 text-center text-[52px] font-bold text-navy">
          Alege povestea
        </h1>

        {/* Cardul povestii */}
        <div className="relative z-10 mt-12 flex justify-center">
          <StoryCard onPlay={handlePlay} />
        </div>
      </main>
    </Stage>
  )
}
