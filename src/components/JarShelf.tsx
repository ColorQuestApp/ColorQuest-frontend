import honeyJarImage from '@/assets/images/honey-jar.png'

const TOP_ROW_SLOTS: Record<number, boolean[]> = {
  1: [false, true, false],
  2: [true, false, true],
  3: [true, true, true],
}

function getJarRows(count: number): boolean[][] {
  if (count <= 3) return [Array.from({ length: count }, () => true)]
  return [[true, true, true], TOP_ROW_SLOTS[count - 3]]
}

interface JarShelfProps {
  jarCount: number
  className?: string
  gapClassName?: string
  showLegs?: boolean
  itemSrc?: string
}

export function JarShelf({
  jarCount,
  className,
  gapClassName = 'gap-[7em]',
  showLegs = true,
  itemSrc = honeyJarImage,
}: JarShelfProps) {
  const count = Math.min(Math.max(jarCount, 0), 6)

  return (
    <div className={`relative ${className ?? ''}`}>
      <div className="absolute bottom-full left-1/2 flex -translate-x-1/2 flex-col-reverse items-center">
        {getJarRows(count).map((slots, rowIndex) => (
          <div key={rowIndex} className={`flex ${gapClassName}`}>
            {slots.map((hasJar, index) => (
              <div key={index} className="w-[7em]">
                {hasJar && <img src={itemSrc} alt="" className="block w-full" />}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="h-[2.6em] rounded-[0.8em] border-[0.3em] border-navy bg-gradient-to-b from-[#D9A06A] to-[#B9824F]" />
      {showLegs && (
        <>
          <div className="absolute left-[5%] top-full h-[4em] w-[2.6em] rounded-b-[0.7em] border-[0.3em] border-t-0 border-navy bg-[#C68A55]" />
          <div className="absolute right-[5%] top-full h-[4em] w-[2.6em] rounded-b-[0.7em] border-[0.3em] border-t-0 border-navy bg-[#C68A55]" />
        </>
      )}
    </div>
  )
}
