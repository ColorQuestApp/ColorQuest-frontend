import { useNavigate, useParams } from 'react-router'
import { JarShelf } from '@/components/JarShelf'
import { TOTAL_LEVELS } from '@/constants/levels'
import { Confetti } from '@/features/level-complete/components/Confetti'
import { SunburstBackground } from '@/features/level-complete/components/SunburstBackground'

export function LevelCompletePage() {
  const navigate = useNavigate()
  const params = useParams()
  const jarCount = Math.min(Math.max(Number(params.jarCount) || 1, 1), 6)
  const level = Math.min(Math.max(Math.trunc(Number(params.level)) || 1, 1), TOTAL_LEVELS)
  const nextPath = level >= TOTAL_LEVELS ? '/gata-masha' : `/play/${params.storyName}/${level + 1}`

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F5F5] font-display">
      <div className="@container relative aspect-[1280/800] w-full max-w-[177.78vh] overflow-hidden">
        <SunburstBackground />
        <Confetti />

        <div className="absolute left-1/2 top-[5%] -translate-x-1/2 rounded-full border-[0.6cqw] border-[#1F3A5F] bg-[#FFD43B] px-[7cqw] py-[1cqw] shadow-[0_0.4cqw_0_#1F3A5F]">
          <h1 className="text-[6.5cqw] font-bold leading-none text-[#1F3A5F]">Bravo!</h1>
        </div>
    
        <div className="absolute bottom-[28%] left-[12%] right-[12%]">
          <img src="/masha1.png" alt="" className="absolute bottom-[80%] left-[2%] w-[19%]" />
          <img src="/bear1.png" alt="" className="absolute bottom-[80%] right-[2%] w-[21%]" />

          <JarShelf jarCount={jarCount} className="text-[1cqw]" />
        </div>

        <p className="absolute bottom-[14%] left-1/2 -translate-x-1/2 whitespace-nowrap text-[3.6cqw] font-bold text-[#1F3A5F]">
          +{jarCount} {jarCount === 1 ? 'borcan' : 'borcane'} cu miere
        </p>

        <button
          type="button"
          onClick={() => navigate(nextPath)}
          className="absolute bottom-[4%] right-[6%] flex items-center gap-[1cqw] rounded-[1.6cqw] border-[0.3cqw] border-[#1F3A5F] bg-[#DCD3EC] px-[2.2cqw] py-[1.1cqw] text-[2.4cqw] font-bold text-[#1F3A5F] shadow-[0_0.4cqw_0_#1F3A5F] transition active:translate-y-[0.3cqw] active:shadow-none"
        >
          Nivelul următor
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </main>
  )
}
