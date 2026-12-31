import { useEffect, useRef } from 'react'
import { playSound, stopSound } from '@/utils/playSound'

const SIZE_CLASSES = {
  md: { button: 'h-[80px] w-[80px] border-[7px]', icon: 'h-[36px] w-[36px]' },
  lg: { button: 'h-[120px] w-[120px] border-[14px]', icon: 'h-[52px] w-[52px]' },
}

interface SoundButtonProps {
  className?: string
  size?: keyof typeof SIZE_CLASSES
  // fisierul audio redat la apasare
  src?: string
}

export function SoundButton({ className, size = 'lg', src }: SoundButtonProps) {
  const sizeClasses = SIZE_CLASSES[size]
  const audioRef = useRef<HTMLAudioElement | null>(null)

  // Cand copilul pleaca de pe ecran, sunetul acestui buton se opreste
  useEffect(() => {
    return () => stopSound(audioRef.current)
  }, [])

  function play() {
    if (src) audioRef.current = playSound(src)
  }

  return (
    <button
      type="button"
      aria-label="Ascultă"
      onClick={play}
      className={`flex cursor-pointer items-center justify-center rounded-full border-navy bg-white ${sizeClasses.button} ${className ?? ''}`}
    >
      <svg viewBox="0 0 48 48" className={sizeClasses.icon} aria-hidden="true">
        <path d="M6 18 H14 L26 8 V40 L14 30 H6Z" fill="#1F3A5F" />
        <path
          d="M32 16 Q40 24 32 32 M36 10 Q48 24 36 38"
          stroke="#1F3A5F"
          strokeWidth={4}
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </button>
  )
}