import { Link } from 'react-router'
import bearImage from '@/assets/images/bear.png'
import honeyJarImage from '@/assets/images/honey-jar.png'
import mashaImage from '@/assets/images/masha.png'
import { Confetti } from '@/components/Confetti'
import { SoundButton } from '@/components/SoundButton'
import { Stage } from '@/components/Stage'
import { SunBurst } from '@/components/SunBurst'
import { getGataSound } from '@/constants/sounds'
import { DEMO_STORY_ID } from '@/constants/stories'

const PYRAMID_ROWS = [1, 2, 3]

export function GataMashaPage() {
    return (
    <Stage backdrop={<SunBurst />}>
      <Confetti />

      <h1 className="absolute top-[14px] left-[338px] flex h-[174px] w-[600px] items-center justify-center rounded-[28px] border-[14px] border-navy bg-sun text-[110px] font-bold text-navy">
        Gata!
      </h1>

      <SoundButton src={getGataSound(DEMO_STORY_ID)} className="absolute top-[76px] left-[1096px]" />

      <img
        src={mashaImage}
        alt=""
        className="animate-jump absolute top-[285px] left-[121px] h-[285px] w-auto motion-reduce:animate-none"
      />
      <img
        src={bearImage}
        alt=""
        className="animate-jump absolute top-[318px] left-[892px] h-[252px] w-auto motion-reduce:animate-none"
        style={{ animationDelay: '0.35s' }}
      />

      <div className="absolute top-[209px] left-[380px] flex w-[520px] flex-col items-center">
        {PYRAMID_ROWS.map((jars) => (
          <div key={jars} className="-mt-1 flex gap-[14px] first:mt-0">
            {Array.from({ length: jars }, (_, index) => (
              <img key={index} src={honeyJarImage} alt="" className="h-[121px] w-auto" />
            ))}
          </div>
        ))}
      </div>

      <div className="absolute top-[575px] left-[124px] h-[47px] w-[997px] rounded-xl border-[5px] border-navy bg-gradient-to-b from-[#D9A06A] to-[#B07A47]" />
      <div className="absolute top-[620px] left-[160px] h-[58px] w-[40px] rounded-b-lg border-[5px] border-navy bg-[#C98F5A]" />
      <div className="absolute top-[620px] left-[1045px] h-[58px] w-[40px] rounded-b-lg border-[5px] border-navy bg-[#C98F5A]" />

      {/* !!!!!va duce la "Alege povestea" cand exista */}
      <Link
        to="/"
        className="absolute top-[680px] left-[291px] flex h-[119px] w-[697px] items-center justify-center rounded-[28px] border-[5px] border-navy bg-lavender text-[54px] font-bold text-navy no-underline"
      >
        Începe un nou joc!
      </Link>
    </Stage>
  )
}