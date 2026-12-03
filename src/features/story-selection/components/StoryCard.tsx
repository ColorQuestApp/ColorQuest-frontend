
import mashaImage from '@/assets/images/masha.png'
import bearImage from '@/assets/images/bear.png'
import honeyJarImage from '@/assets/images/honey-jar.png'
import grassBack from '@/assets/images/grass-back.png'
import grassFront from '@/assets/images/grass-front.png'

interface StoryCardProps {
  onPlay: () => void
}

export function StoryCard({ onPlay }: StoryCardProps) {
  return (
    <section className="relative flex h-[537px] w-[322px] shrink-0 flex-col items-center overflow-hidden rounded-[24px] border-[5px] border-navy bg-white">

      {/* Preview-ul povestii */}
      <div className="relative mt-[6px] flex h-[320px] w-[292px] shrink-0 items-end justify-center overflow-hidden rounded-[20px] border-[4px] border-navy bg-gradient-to-b from-[#B8E1FA] to-[#D9F0FF]">

        {/* Soarele */}
        <div className="absolute right-[35px] top-[35px] z-0 h-[52px] w-[52px] rounded-full bg-[#FFE36A]" />

        {/* Norul din scena */}
        <div className="absolute left-[45px] top-[48px] z-0 h-[28px] w-[95px] rounded-[50%] bg-white opacity-90" />

        {/* Borcan plutitor stanga */}
        <img
          src={honeyJarImage}
          alt=""
          aria-hidden="true"
          className="absolute left-[18px] top-[45px] z-[4] h-[40px] w-auto object-contain"
        />

        {/* Borcan plutitor dreapta */}
        <img
          src={honeyJarImage}
          alt=""
          aria-hidden="true"
          className="absolute right-[12px] top-[75px] z-[4] h-[40px] w-auto object-contain"
        />

        {/* Iarba din spate */}
        <img
          src={grassBack}
          alt=""
          className="absolute bottom-0 left-0 z-[1] h-auto w-full"
        />

        {/* Iarba din fata */}
        <img
          src={grassFront}
          alt=""
          className="absolute bottom-0 left-0 z-[2] h-auto w-full"
        />

        {/* Personajele */}
        <div className="relative z-10 flex h-full w-full items-end justify-center pb-0 translate-y-[12px]">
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
      </div>

      {/* Titlul povestii */}
      <h2 className="mt-[10px] text-[29px] font-bold text-navy">
        Masha și ursul
      </h2>

      {/* Borcanele de miere */}
      <div className="mt-[12px] flex items-center justify-center gap-[18px]">
        {[1, 2, 3].map((jar) => (
          <img
            key={jar}
            src={honeyJarImage}
            alt="Borcanel cu miere"
            className="h-[42px] w-auto object-contain"
          />
        ))}
      </div>

      {/* Buton Play */}
      <button
        type="button"
        onClick={onPlay}
        aria-label="Joaca povestea Masha si ursul"
        className="mb-[8px] mt-auto flex h-[60px] w-[120px] items-center justify-center rounded-full border-[4px] border-navy bg-[#F5A5CE] text-[25px] text-navy"
      >
        ▶
      </button>
    </section>
  )
}
