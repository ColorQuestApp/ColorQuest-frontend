import { useNavigate, useParams } from 'react-router'
import { JarShelf } from '@/components/JarShelf'
import { SoundButton } from '@/components/SoundButton'
import { Stage } from '@/components/Stage'
import { getBravoStory } from '@/constants/bravoStories'
import { TOTAL_LEVELS } from '@/constants/levels'
import { getBravoSound } from '@/constants/sounds'
import { Confetti } from '@/features/level-complete/components/Confetti'
import { SunburstBackground } from '@/features/level-complete/components/SunburstBackground'

export function LevelCompletePage() {
  const navigate = useNavigate()
  const params = useParams()
  const story = getBravoStory(params.storyName)
  const jarCount = Math.min(Math.max(Number(params.jarCount) || 1, 1), 6)
  const level = Math.min(Math.max(Math.trunc(Number(params.level)) || 1, 1), TOTAL_LEVELS)
  const nextPath = level >= TOTAL_LEVELS ? `/gata/${params.storyName}` : `/play/${params.storyName}/${level + 1}`

  return (
    <Stage backgroundClassName="bg-[#F5F5F5]" backdrop={<SunburstBackground />}>
      <main className="@container relative h-full w-full font-display">
        <Confetti />

        <div className="absolute left-1/2 top-[5%] -translate-x-1/2 rounded-full border-[0.6cqw] border-[#1F3A5F] bg-[#FFD43B] px-[7cqw] py-[1cqw] shadow-[0_0.4cqw_0_#1F3A5F]">
          <h1 className="text-[6.5cqw] font-bold leading-none text-[#1F3A5F]">Bravo!</h1>
        </div>

        <SoundButton
          size="md"
          src={getBravoSound(params.storyName, jarCount)}
          className="absolute top-[6%] right-[6%]"
        />

        <div className="absolute bottom-[28%] left-[12%] right-[12%]">
          <img src={story.left.src} alt="" style={{ width: story.left.width }} className="absolute bottom-[80%] left-[2%]" />
          <img src={story.right.src} alt="" style={{ width: story.right.width }} className="absolute bottom-[80%] right-[2%]" />

          <JarShelf jarCount={jarCount} itemSrc={story.reward.src} className="text-[1cqw]" />
        </div>

        <p className="absolute bottom-[14%] left-1/2 -translate-x-1/2 whitespace-nowrap text-[3.6cqw] font-bold text-[#1F3A5F]">
          +{jarCount} {jarCount === 1 ? story.reward.one : story.reward.many}
        </p>

        <button
          type="button"
          onClick={() => navigate(nextPath)}
          className="absolute bottom-[4%] right-[6%] flex items-center gap-[1cqw] rounded-[1.6cqw] border-[0.3cqw] border-[#1F3A5F] bg-[#DCD3EC] px-[2.2cqw] py-[1.1cqw] text-[2.4cqw] font-bold text-[#1F3A5F] shadow-[0_0.4cqw_0_#1F3A5F] transition active:translate-y-[0.3cqw] active:shadow-none"
        >
          Nivelul următor
          <span aria-hidden="true">→</span>
        </button>
      </main>
    </Stage>
  )
}