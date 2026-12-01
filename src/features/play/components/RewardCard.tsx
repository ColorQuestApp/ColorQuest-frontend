import mashaImage from '@/assets/images/masha.png'
import { JarShelf } from '@/components/JarShelf'

interface RewardCardProps {
  jarCount: number
  className?: string
}

export function RewardCard({ jarCount, className }: RewardCardProps) {
  return (
    <section
      aria-label={`Premiul tău: ${jarCount} borcane cu miere`}
      className={`relative h-[314px] w-[424px] rounded-[22px] border-[5px] border-navy bg-[#FFF3C9] ${className ?? ''}`}
    >
      <h2 className="absolute top-[14px] left-[168px] flex h-[47px] w-[216px] items-center justify-center rounded-full border-[4px] border-navy bg-white text-[28px] leading-none font-bold text-navy">
        Premiul tău
      </h2>
      <img src={mashaImage} alt="" className="absolute top-[94px] left-[2px] h-[202px] w-auto" />
      <JarShelf
        jarCount={jarCount}
        showLegs={false}
        gapClassName="gap-[2.5em]"
        className="absolute top-[160px] left-[160px] w-[250px] text-[9px] transition-all"
      />
    </section>
  )
}
