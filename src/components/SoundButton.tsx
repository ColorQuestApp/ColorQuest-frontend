interface SoundButtonProps {
  className?: string
}

// de pus sunet real(doar buton vizual acum)
export function SoundButton({ className }: SoundButtonProps) {
  return (
    <button
      type="button"
      aria-label="Sunet"
      className={`flex h-[120px] w-[120px] cursor-pointer items-center justify-center rounded-full border-[14px] border-navy bg-white ${className ?? ''}`}
    >
      <svg viewBox="0 0 48 48" className="h-[52px] w-[52px]" aria-hidden="true">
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