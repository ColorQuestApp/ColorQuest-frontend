import { useNavigate } from 'react-router'
import cloudImage from '@/assets/images/cloud.png'
import dogBlueImage from '@/assets/images/dog-blue.png'
import dogOrangeImage from '@/assets/images/dog-orange.png'
import hillsBackImage from '@/assets/images/hills-back.png'
import hillsFrontImage from '@/assets/images/hills-front.png'
import lemmingBlueImage from '@/assets/images/lemming-blue.png'
import lemmingGreenImage from '@/assets/images/lemming-green.png'
import lemmingPurpleImage from '@/assets/images/lemming-purple.png'
import mashaImage from '@/assets/images/masha.png'
import bearImage from '@/assets/images/bear.png'
import sunImage from '@/assets/images/sun.png'
import { SoundButton } from '@/components/SoundButton'
import { Stage } from '@/components/Stage'
import { START_SOUND } from '@/constants/sounds'

// Ruta ecranului "Alege povestea" (o stabilim cu Andra)
const STORY_SELECT_ROUTE = '/alege-povestea'

// Imaginile de decor, în ordinea în care se suprapun (prima e în spate, ultima în față)
const DECORATIONS = [
    { src: sunImage, className: 'left-[20px] top-[37px] w-[230px]' },
    { src: cloudImage, className: 'left-[932px] top-[72px] w-[244px]' },
    { src: lemmingBlueImage, className: 'left-[454px] top-[458px] w-[129px]' },
    { src: lemmingPurpleImage, className: 'left-[588px] top-[532px] w-[103px]' },
    { src: lemmingGreenImage, className: 'left-[700px] top-[501px] w-[87px]' },
    { src: mashaImage, className: 'left-[6px] top-[483px] w-[216px]' },
    { src: bearImage, className: 'left-[195px] top-[563px] w-[201px]' },
    { src: dogBlueImage, className: 'left-[893px] top-[533px] w-[195px]' },
    { src: dogOrangeImage, className: 'left-[1086px] top-[471px] w-[180px]' },
]

export function HomePage() {
    const navigate = useNavigate()

    return (
        <Stage
            backgroundClassName="bg-[#F2EFE2]"
            backdrop={
                <div className="pointer-events-none absolute inset-0 select-none">
                    <div className="absolute inset-x-0 bottom-(--stage-bottom-gap) h-[294px]">
                        <img src={hillsBackImage} alt="" draggable={false} className="absolute bottom-0 left-0 h-[294px] w-full" />
                        <img src={hillsFrontImage} alt="" draggable={false} className="absolute bottom-0 left-0 h-[175px] w-full" />
                    </div>
                </div>
            }
        >
            <div className="absolute inset-0 font-display select-none">
                {DECORATIONS.map((item) => (
                    <img
                        key={item.src}
                        src={item.src}
                        alt=""
                        draggable={false}
                        className={`pointer-events-none absolute ${item.className}`}
                    />
                ))}

                <button
                    type="button"
                    onClick={() => navigate(STORY_SELECT_ROUTE)}
                    className="absolute top-[242px] left-[410px] h-[148px] w-[460px] cursor-pointer touch-manipulation rounded-[48px] border-[12px] border-[#253A5E] bg-[#F9D55B] text-[96px] leading-none font-extrabold text-[#253A5E] active:scale-95"
                >
                    START
                </button>

                <SoundButton size="md"  src={START_SOUND} className="absolute top-[189px] left-[1143px]" />
            </div>
        </Stage>
    )
}