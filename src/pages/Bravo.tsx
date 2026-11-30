import { useNavigate, useParams } from 'react-router'
import { Confetti } from '../features/level-complete/components/Confetti'
import { SunburstBackground } from '../features/level-complete/components/SunburstBackground'

// Pe ce locuri stau borcanele, de jos în sus. Fiecare rând are 3 locuri,
// iar cele de sus sunt puse exact peste cele de jos, simetric:
// 3 → [■■■], 4 → [■■■] + [□■□], 5 → [■■■] + [■□■], 6 → [■■■] + [■■■]
const TOP_ROW_SLOTS: Record<number, boolean[]> = {
  1: [false, true, false],
  2: [true, false, true],
  3: [true, true, true],
}

function getJarRows(count: number): boolean[][] {
  if (count <= 3) return [Array.from({ length: count }, () => true)]
  return [[true, true, true], TOP_ROW_SLOTS[count - 3]]
}

// Ecranul „Bravo!” afișat după terminarea unui nivel.
// Toate mărimile sunt în cqw (procente din lățimea ecranului),
// ca designul să se scaleze la fel ca în Figma pe orice tabletă.
// Numărul de borcane vine din adresă: /bravo/1 … /bravo/6
export function LevelCompletePage() {
  const navigate = useNavigate()
  const params = useParams()
  const jarCount = Math.min(Math.max(Number(params.jarCount) || 1, 1), 6)

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F5F5] font-display">
      <div className="@container relative aspect-[1280/800] w-full max-w-[177.78vh] overflow-hidden">
        <SunburstBackground />
        <Confetti />

        {/* Bannerul „Bravo!” */}
        <div className="absolute left-1/2 top-[5%] -translate-x-1/2 rounded-full border-[0.6cqw] border-[#1F3A5F] bg-[#FFD43B] px-[7cqw] py-[1cqw] shadow-[0_0.4cqw_0_#1F3A5F]">
          <h1 className="text-[6.5cqw] font-bold leading-none text-[#1F3A5F]">Bravo!</h1>
        </div>

        {/* Raftul, cu personajele și borcanele așezate pe el */}
        <div className="absolute bottom-[28%] left-[12%] right-[12%]">
          {/* Personajele: imagini exportate din Figma, puse în public/images */}
          <img src="/masha1.png" alt="" className="absolute bottom-[80%] left-[2%] w-[19%]" />
          <img src="/bear1.png" alt="" className="absolute bottom-[80%] right-[2%] w-[21%]" />

          {/* Borcanele: 1–3 pe un rând, 4–6 pe două rânduri */}
          <div className="absolute bottom-full left-1/2 flex -translate-x-1/2 flex-col-reverse items-center">
            {getJarRows(jarCount).map((slots, rowIndex) => (
              <div key={rowIndex} className="flex gap-[7cqw]">
                {slots.map((hasJar, index) => (
                  <div key={index} className="w-[7cqw]">
                    {hasJar && <img src="/honey.png" alt="" className="block w-full" />}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="h-[2.6cqw] rounded-[0.8cqw] border-[0.3cqw] border-[#1F3A5F] bg-gradient-to-b from-[#D9A06A] to-[#B9824F]" />
          <div className="absolute left-[5%] top-full h-[4cqw] w-[2.6cqw] rounded-b-[0.7cqw] border-[0.3cqw] border-t-0 border-[#1F3A5F] bg-[#C68A55]" />
          <div className="absolute right-[5%] top-full h-[4cqw] w-[2.6cqw] rounded-b-[0.7cqw] border-[0.3cqw] border-t-0 border-[#1F3A5F] bg-[#C68A55]" />
        </div>

        {/* Recompensa */}
        <p className="absolute bottom-[14%] left-1/2 -translate-x-1/2 whitespace-nowrap text-[3.6cqw] font-bold text-[#1F3A5F]">
          +{jarCount} {jarCount === 1 ? 'borcan' : 'borcane'} cu miere
        </p>

        {/* Butonul */}
        <button
          type="button"
          onClick={() => navigate('/')}
          className="absolute bottom-[4%] right-[6%] flex items-center gap-[1cqw] rounded-[1.6cqw] border-[0.3cqw] border-[#1F3A5F] bg-[#DCD3EC] px-[2.2cqw] py-[1.1cqw] text-[2.4cqw] font-bold text-[#1F3A5F] shadow-[0_0.4cqw_0_#1F3A5F] transition active:translate-y-[0.3cqw] active:shadow-none"
        >
          Nivelul următor
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </main>
  )
}
