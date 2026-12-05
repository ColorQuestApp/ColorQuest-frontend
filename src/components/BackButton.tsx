interface BackButtonProps {
  onClick: () => void
  label: string
  className?: string
}

export function BackButton({ onClick, label, className }: BackButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`z-20 flex h-[72px] w-[82px] cursor-pointer items-center justify-center rounded-[22px] border-[4px] border-navy bg-[#DCD3EC] text-navy shadow-[0_6px_0_#1F3A5F] transition hover:brightness-[0.98] active:translate-y-[4px] active:shadow-[0_2px_0_#1F3A5F] ${className ?? ''}`}
    >
      <svg viewBox="0 0 32 32" width={32} height={32} fill="none" aria-hidden="true" className="shrink-0">
        <path
          d="M27 16H6M6 16L15 7M6 16L15 25"
          stroke="#1F3A5F"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}
