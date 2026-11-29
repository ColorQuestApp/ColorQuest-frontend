import { useNavigate, useParams } from 'react-router'
import { DEMO_STORY_ID, STORIES } from '@/constants/stories'
import { useLevelStars } from '@/hooks/useLevelStars'

export function LevelPlayPlaceholderPage() {
  const { storyName, level } = useParams<{ storyName?: string; level?: string }>()
  const navigate = useNavigate()
  const { completeLevel } = useLevelStars()

  const activeStoryId = storyName && storyName in STORIES ? storyName : DEMO_STORY_ID
  const storyTitle = STORIES[activeStoryId]?.title ?? STORIES[DEMO_STORY_ID].title
  const levelNumber = Math.max(1, Number(level) || 1)

  function handleSimulateComplete(correctAnswers: number) {
    completeLevel({
      storyName: activeStoryId,
      level: levelNumber,
      correctAnswers,
      totalAnswers: 3,
    })
    navigate(`/levels/${activeStoryId}`)
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#BFD9BA] p-6 text-center">
      <div className="w-full max-w-md rounded-2xl border-2 border-[#2D3154] bg-white p-6 shadow-md">
        <p className="text-sm font-bold uppercase tracking-wide text-[#6B7280]">{storyTitle}</p>
        <h1 className="mt-1 text-3xl font-extrabold text-[#1F244B]">Nivelul {levelNumber}</h1>
        <p className="mt-3 text-sm text-[#4B5563]">
          Ecran temporar pentru testarea hărții de nivele. Poți simula finalizarea nivelului sau te
          poți întoarce la hartă.
        </p>

        <div className="mt-6 flex flex-col gap-2.5">
          {[1, 2, 3].map((stars) => (
            <button
              key={stars}
              type="button"
              onClick={() => handleSimulateComplete(stars)}
              className="cursor-pointer rounded-xl border-2 border-[#2D3154] bg-[#FDE68A] px-4 py-2.5 font-bold text-[#1F244B] transition hover:bg-[#FCD34D]"
            >
              Simulează finalizare cu {stars} {stars === 1 ? 'stea' : 'stele'}
            </button>
          ))}

          <button
            type="button"
            onClick={() => navigate(`/levels/${activeStoryId}`)}
            className="mt-2 cursor-pointer rounded-xl border-2 border-[#2D3154] bg-[#CFC5EA] px-4 py-2.5 font-bold text-[#1F244B] transition hover:bg-[#C2B6E4]"
          >
            ← Înapoi la hartă
          </button>
        </div>
      </div>
    </main>
  )
}
