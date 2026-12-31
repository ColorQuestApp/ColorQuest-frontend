
import bearImage from '@/assets/images/bear.png'
import dogBlueImage from '@/assets/images/dog-blue.png'
import dogOrangeImage from '@/assets/images/dog-orange.png'
import starImage from '@/assets/images/gata/bluey/star.png'

import lemmingBlueImage from '@/assets/images/lemming-blue.png'
import lemmingPurpleImage from '@/assets/images/lemming-purple.png'
import greenLemmingImage from '@/assets/images/lemming-green.png'
import lemonImage from '@/assets/images/gata/grizzy/lemon.png'

import honeyJarImage from '@/assets/images/honey-jar.png'
import mashaImage from '@/assets/images/masha.png'
import hillsBack from '@/assets/images/hills-back.png'
import hillsFront from '@/assets/images/hills-front.png'

interface StoryCardProps {
  title: string
  type: 'masha' | 'bluey' | 'grizzy'
  onPlay: () => void
}

export function StoryCard({ title, type, onPlay }: StoryCardProps) {
  const isMasha = type === 'masha'
  const isBluey = type === 'bluey'

  const rewardImage = isMasha
    ? honeyJarImage
    : isBluey
      ? starImage
      : lemonImage

  return (
    <section className="relative flex h-[537px] w-[322px] shrink-0 flex-col items-center overflow-hidden rounded-[24px] border-[5px] border-navy bg-white">
      {/* Preview-ul povestii */}
      <div className="relative mt-[6px] flex h-[320px] w-[292px] shrink-0 items-end justify-center overflow-hidden rounded-[20px] border-[4px] border-navy bg-gradient-to-b from-[#B8E1FA] to-[#D9F0FF]">
        {/* Soarele */}
        <div className="absolute right-[35px] top-[35px] z-0 h-[52px] w-[52px] rounded-full bg-[#FFE36A]" />

        {/* Norul din scena */}
        <div className="absolute left-[45px] top-[48px] z-0 h-[28px] w-[95px] rounded-[50%] bg-white opacity-90" />

        {/* Borcanele plutitoare pentru Masha */}
        {isMasha && (
          <>
            <img
              src={honeyJarImage}
              alt=""
              aria-hidden="true"
              className="absolute left-[18px] top-[45px] z-[4] h-[40px] w-auto object-contain"
            />
            <img
              src={honeyJarImage}
              alt=""
              aria-hidden="true"
              className="absolute right-[12px] top-[75px] z-[4] h-[40px] w-auto object-contain"
            />
          </>
        )}

        {/* Stelutele plutitoare pentru Bluey */}
        {isBluey && (
          <>
            <img
              src={starImage}
              alt=""
              aria-hidden="true"
              className="absolute left-[18px] top-[45px] z-[4] h-[40px] w-auto object-contain"
            />
            <img
              src={starImage}
              alt=""
              aria-hidden="true"
              className="absolute right-[12px] top-[75px] z-[4] h-[40px] w-auto object-contain"
            />
            <img
              src={starImage}
              alt=""
              aria-hidden="true"
              className="absolute left-[130px] top-[25px] z-[4] h-[28px] w-auto object-contain"
            />
          </>
        )}

        {/* Lamaile plutitoare pentru Grizzy */}
        {!isMasha && !isBluey && (
          <>
            <img
              src={lemonImage}
              alt=""
              aria-hidden="true"
              className="absolute left-[18px] top-[45px] z-[4] h-[40px] w-auto object-contain"
            />
            <img
              src={lemonImage}
              alt=""
              aria-hidden="true"
              className="absolute right-[12px] top-[75px] z-[4] h-[40px] w-auto object-contain"
            />
          </>
        )}

        {/* Dealurile din spate */}
        <img
          src={hillsBack}
          alt=""
          aria-hidden="true"
          className="absolute bottom-0 left-0 z-[1] h-auto w-full"
        />

        {/* Dealurile din fata */}
        <img
          src={hillsFront}
          alt=""
          aria-hidden="true"
          className="absolute bottom-0 left-0 z-[2] h-auto w-full"
        />

        {/* Personajele */}
        {isMasha ? (
          <div className="relative z-10 flex h-full w-full translate-y-[12px] items-end justify-center pb-0">
            <img
              src={mashaImage}
              alt="Masha"
              className="-mr-[12px] h-[245px] w-auto max-w-[48%] object-contain"
            />
            <img
              src={bearImage}
              alt="Ursul"
              className="-ml-[12px] h-[260px] w-auto max-w-[55%] object-contain"
            />
          </div>
        ) : isBluey ? (
          <div className="relative z-10 flex h-full w-full translate-y-[12px] items-end justify-center pb-0">
            <img
              src={dogBlueImage}
              alt="Cățelul albastru"
              className="-mr-[12px] h-[245px] w-auto max-w-[55%] object-contain"
            />
            <img
              src={dogOrangeImage}
              alt="Cățelul portocaliu"
              className="-ml-[12px] h-[190px] w-auto max-w-[45%] object-contain"
            />
          </div>
        ) : (
          <div className="relative z-10 flex h-full w-full translate-y-[12px] items-end justify-center">
            {/* Lemingul albastru */}
            <img
              src={lemmingBlueImage}
              alt="Leming albastru"
              className="relative z-10 h-[190px] w-auto max-w-[45%] translate-y-[-8px] translate-x-[4px] object-contain"
            />

            {/* Lemingul mov */}
            <img
              src={lemmingPurpleImage}
              alt="Leming mov"
              className="relative z-10 -ml-[20px] h-[150px] w-auto max-w-[40%] -translate-y-[28px] translate-x-[4px] object-contain"
            />

            {/* Lemingul verde */}
            <img
              src={greenLemmingImage}
              alt="Leming verde"
              className="absolute bottom-[145px] left-[54%] z-20 h-[110px] w-auto -translate-x-1/2 object-contain"
            />
          </div>
        )}
      </div>

      {/* Titlul povestii */}
      <h2 className="mt-[10px] text-[29px] font-bold text-navy">
        {title}
      </h2>

      {/* Recompense */}
      <div className="mt-[12px] flex items-center justify-center gap-[18px]">
        {[1, 2, 3].map((item) => (
          <img
            key={item}
            src={rewardImage}
            alt=""
            className="h-[42px] w-auto object-contain"
          />
        ))}
      </div>

      {/* Buton Play */}
      <button
        type="button"
        onClick={onPlay}
        aria-label={`Joacă povestea ${title}`}
        className={`mb-[8px] mt-auto flex h-[60px] w-[120px] cursor-pointer items-center justify-center rounded-full border-[4px] border-navy text-[25px] text-navy transition-all duration-200 hover:scale-105 hover:text-white ${
          isMasha
            ? 'bg-[#F5A5CE] hover:bg-[#F08DBD]'
            : isBluey
              ? 'bg-[#F28C28] hover:bg-[#DD7615]'
              : 'bg-[#FFD13F] hover:bg-[#E9B91F]'
        }`}
      >
        ▶
      </button>
    </section>
  )
}
