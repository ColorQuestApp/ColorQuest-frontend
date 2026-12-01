interface CheckButtonProps {
  onClick: () => void
  className?: string
}

export function CheckButton({ onClick, className }: CheckButtonProps) {
  return (
    <button
      type="button"
      aria-label="Verifică"
      onClick={onClick}
      className={`flex cursor-pointer touch-manipulation items-center justify-center rounded-full border-[11px] border-navy bg-gradient-to-b from-[#A6E28C] to-[#6DC24B] transition active:scale-95 ${className ?? ''}`}
    >
      <svg viewBox="0 0 48 48" className="h-[96px] w-[96px]" aria-hidden="true">
        <path
          d="M10 25 L20 35 L38 14"
          stroke="white"
          strokeWidth={7}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}
