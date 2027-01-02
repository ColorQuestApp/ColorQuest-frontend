import { getStoryArt } from '@/features/play/utils/getStoryArt'

const MAX_REWARDS = 3

interface RewardCardProps {
  storyName: string
  jarCount: number
  className?: string
}

export function RewardCard({ storyName, jarCount, className }: RewardCardProps) {
  const { left: character, collectible } = getStoryArt(storyName)

  return (
    <section
      aria-label={`Premiul tău: ${jarCount} din ${MAX_REWARDS}`}
      className={`relative h-[314px] w-[424px] rounded-[22px] border-[5px] border-navy bg-[#FFF3C9] ${className ?? ''}`}
    >
      <h2 className="absolute top-[14px] left-[168px] flex h-[47px] w-[216px] items-center justify-center rounded-full border-[4px] border-navy bg-white text-[28px] leading-none font-bold text-navy">
        Premiul tău
      </h2>
      <img
        src={character.src}
        alt=""
        className="absolute top-[94px] left-[2px] h-[202px] w-[161px] object-contain object-bottom"
      />
      <div className="absolute top-[160px] left-[160px] w-[250px] text-[9px]">
        <div className="absolute inset-x-0 bottom-full flex items-end justify-center gap-[2.5em]">
          {Array.from({ length: jarCount }, (_, index) => (
            <img key={index} src={collectible.src} alt="" className="w-[7em] shrink-0" />
          ))}
        </div>
        <div className="h-[2.6em] rounded-[0.8em] border-[0.3em] border-navy bg-gradient-to-b from-[#D9A06A] to-[#B9824F]" />
      </div>
    </section>
  )
}
