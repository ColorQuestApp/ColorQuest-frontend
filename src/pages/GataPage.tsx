import { Link, useParams } from 'react-router'
import { Confetti } from '@/components/Confetti'
import { SoundButton } from '@/components/SoundButton'
import { Stage } from '@/components/Stage'
import { SunBurst } from '@/components/SunBurst'
import { DEMO_STORY_ID } from '@/constants/stories'
import { GATA_STORIES } from '@/features/gata/constants/gataStories'
import { getGataSound } from '@/constants/sounds'

const PYRAMID_ROWS = [1, 2, 3]

export function GataPage() {
  const { storyName } = useParams<{ storyName?: string }>()
  const story = GATA_STORIES[storyName && storyName in GATA_STORIES ? storyName : DEMO_STORY_ID]

  return (
    <Stage backdrop={<SunBurst />}>
      <Confetti />

      <h1 className="absolute top-[14px] left-[338px] flex h-[174px] w-[600px] items-center justify-center rounded-[28px] border-[14px] border-navy bg-sun text-[110px] font-bold text-navy">
        Gata!
      </h1>

      <SoundButton src={getGataSound(storyName)} className="absolute top-[76px] left-[1096px]" />

      {/* Personajele stau pe bancuta aia */}
      <img
        src={story.left.src}
        alt=""
        style={{ height: story.left.height }}
        className="animate-jump absolute bottom-[230px] left-[121px] w-auto motion-reduce:animate-none"
      />
      <img
        src={story.right.src}
        alt=""
        style={{ height: story.right.height, animationDelay: '0.35s' }}
        className="animate-jump absolute right-[159px] bottom-[230px] w-auto motion-reduce:animate-none"
      />

      <div className="absolute bottom-[236px] left-[380px] flex w-[520px] flex-col items-center">
        {PYRAMID_ROWS.map((count) => (
          <div key={count} className="-mt-1 flex gap-[14px] first:mt-0">
            {Array.from({ length: count }, (_, index) => (
              <img
                key={index}
                src={story.collectible.src}
                alt=""
                style={{ height: story.collectible.height }}
                className="w-auto"
              />
            ))}
          </div>
        ))}
      </div>

      <div className="absolute top-[575px] left-[124px] h-[47px] w-[997px] rounded-xl border-[5px] border-navy bg-gradient-to-b from-[#D9A06A] to-[#B07A47]" />
      <div className="absolute top-[620px] left-[160px] h-[58px] w-[40px] rounded-b-lg border-[5px] border-navy bg-[#C98F5A]" />
      <div className="absolute top-[620px] left-[1045px] h-[58px] w-[40px] rounded-b-lg border-[5px] border-navy bg-[#C98F5A]" />

      <Link
        to="/alege-povestea"
        className="absolute top-[680px] left-[291px] flex h-[119px] w-[697px] items-center justify-center rounded-[28px] border-[5px] border-navy bg-lavender text-[54px] font-bold text-navy no-underline"
      >
        Începe un nou joc!
      </Link>
    </Stage>
  )
}
