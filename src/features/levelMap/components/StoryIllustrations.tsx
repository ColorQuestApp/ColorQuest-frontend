interface IllustrationProps {
  className?: string
}

interface StarIconProps {
  filled: boolean
  className?: string
}

interface HoneyJarRewardProps {
  unlocked: boolean
  completedCount: number
  totalLevels: number
}

export function StarIcon({ filled, className = 'h-4 w-4' }: StarIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2.4l2.76 5.6 6.18.9-4.47 4.35 1.06 6.15L12 16.5l-5.53 2.9 1.06-6.15L3.06 8.9l6.18-.9L12 2.4z"
        fill={filled ? '#FBC02D' : '#E2E8F0'}
        stroke={filled ? '#C98A00' : '#94A3B8'}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function BearIllustration({ className = 'w-28 h-28' }: IllustrationProps) {
  return (
    <svg viewBox="0 0 140 150" className={className} aria-hidden="true">
      {/* Left & Right Ears */}
      <circle cx="42" cy="30" r="16" fill="#9B6644" stroke="#2D3154" strokeWidth="3.5" />
      <circle cx="42" cy="30" r="8" fill="#E3B98E" />
      <circle cx="98" cy="30" r="16" fill="#9B6644" stroke="#2D3154" strokeWidth="3.5" />
      <circle cx="98" cy="30" r="8" fill="#E3B98E" />

      {/* Waving Arms */}
      <ellipse
        cx="26"
        cy="82"
        rx="13"
        ry="24"
        transform="rotate(-35 26 82)"
        fill="#9B6644"
        stroke="#2D3154"
        strokeWidth="3.5"
      />
      <ellipse
        cx="114"
        cy="82"
        rx="13"
        ry="24"
        transform="rotate(35 114 82)"
        fill="#9B6644"
        stroke="#2D3154"
        strokeWidth="3.5"
      />

      {/* Body */}
      <ellipse cx="70" cy="106" rx="34" ry="32" fill="#9B6644" stroke="#2D3154" strokeWidth="3.5" />
      <ellipse cx="70" cy="110" rx="21" ry="22" fill="#E6C39A" />

      {/* Feet */}
      <ellipse cx="47" cy="134" rx="14" ry="8" fill="#7D4F32" stroke="#2D3154" strokeWidth="3" />
      <ellipse cx="93" cy="134" rx="14" ry="8" fill="#7D4F32" stroke="#2D3154" strokeWidth="3" />

      {/* Head */}
      <circle cx="70" cy="54" r="32" fill="#9B6644" stroke="#2D3154" strokeWidth="3.5" />
      <ellipse cx="70" cy="63" rx="16" ry="12" fill="#E6C39A" />

      {/* Eyes & Cheeks */}
      <circle cx="56" cy="48" r="4" fill="#2D3154" />
      <circle cx="57.5" cy="46.5" r="1.4" fill="#FFFFFF" />
      <circle cx="84" cy="48" r="4" fill="#2D3154" />
      <circle cx="85.5" cy="46.5" r="1.4" fill="#FFFFFF" />
      <ellipse cx="47" cy="57" rx="5.5" ry="3.2" fill="#F48FB1" opacity="0.7" />
      <ellipse cx="93" cy="57" rx="5.5" ry="3.2" fill="#F48FB1" opacity="0.7" />

      {/* Nose & Smile */}
      <ellipse cx="70" cy="58" rx="6" ry="4.5" fill="#2D3154" />
      <path
        d="M63 66 Q70 72 77 66"
        fill="none"
        stroke="#2D3154"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function MashaIllustration({ className = 'w-24 h-28' }: IllustrationProps) {
  return (
    <svg viewBox="0 0 120 150" className={className} aria-hidden="true">
      {/* Raised Arms */}
      <path
        d="M36 92 L18 68"
        stroke="#FAD7B8"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M36 92 L18 68"
        stroke="#2D3154"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="17" cy="66" r="6" fill="#FAD7B8" stroke="#2D3154" strokeWidth="2.5" />

      <path
        d="M84 92 L102 68"
        stroke="#FAD7B8"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <circle cx="103" cy="66" r="6" fill="#FAD7B8" stroke="#2D3154" strokeWidth="2.5" />

      {/* Shoes */}
      <ellipse cx="48" cy="138" rx="10" ry="6" fill="#7E3F98" stroke="#2D3154" strokeWidth="2.8" />
      <ellipse cx="72" cy="138" rx="10" ry="6" fill="#7E3F98" stroke="#2D3154" strokeWidth="2.8" />

      {/* Dress */}
      <path
        d="M40 84 L80 84 L92 134 L28 134 Z"
        fill="#EC6BA9"
        stroke="#2D3154"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path d="M50 84 L70 84 L66 108 L54 108 Z" fill="#F9B8D9" />
      <circle cx="60" cy="116" r="4" fill="#FFD54F" stroke="#2D3154" strokeWidth="2" />

      {/* Headscarf */}
      <path
        d="M28 52 C28 24, 92 24, 92 52 C94 74, 82 88, 60 88 C38 88, 26 74, 28 52 Z"
        fill="#9C4DCC"
        stroke="#2D3154"
        strokeWidth="3.2"
      />

      {/* Face */}
      <circle cx="60" cy="54" r="22" fill="#FAD7B8" stroke="#2D3154" strokeWidth="2.8" />

      {/* Blonde Bangs */}
      <path
        d="M40 46 Q50 32 60 40 Q70 32 80 46 Q69 42 60 45 Q50 42 40 46 Z"
        fill="#FDD835"
        stroke="#2D3154"
        strokeWidth="2.2"
      />

      {/* Eyes, Cheeks & Smile */}
      <circle cx="52" cy="54" r="3.2" fill="#2E7D32" />
      <circle cx="68" cy="54" r="3.2" fill="#2E7D32" />
      <ellipse cx="45" cy="60" rx="4" ry="2.4" fill="#F48FB1" opacity="0.7" />
      <ellipse cx="75" cy="60" rx="4" ry="2.4" fill="#F48FB1" opacity="0.7" />
      <path
        d="M54 63 Q60 69 66 63"
        fill="none"
        stroke="#2D3154"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function TreeIllustration({ className = 'w-28 h-32' }: IllustrationProps) {
  return (
    <svg viewBox="0 0 120 140" className={className} aria-hidden="true">
      {/* Trunk */}
      <rect
        x="51"
        y="84"
        width="18"
        height="48"
        rx="6"
        fill="#8D6E63"
        stroke="#2D3154"
        strokeWidth="3"
      />
      {/* Canopy */}
      <circle cx="42" cy="64" r="26" fill="#59B85D" stroke="#2D3154" strokeWidth="3" />
      <circle cx="78" cy="64" r="26" fill="#59B85D" stroke="#2D3154" strokeWidth="3" />
      <circle cx="60" cy="42" r="30" fill="#6BD06F" stroke="#2D3154" strokeWidth="3" />
      <circle cx="52" cy="34" r="10" fill="#8EE391" opacity="0.75" />
    </svg>
  )
}

export function MeadowFlower({ className = 'w-8 h-8' }: IllustrationProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="10" r="6" fill="#FFFFFF" />
      <circle cx="30" cy="20" r="6" fill="#FFFFFF" />
      <circle cx="20" cy="30" r="6" fill="#FFFFFF" />
      <circle cx="10" cy="20" r="6" fill="#FFFFFF" />
      <circle cx="20" cy="20" r="5" fill="#FBC02D" />
    </svg>
  )
}

export function MeadowSparkle({ className = 'w-7 h-7' }: IllustrationProps) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path
        d="M18 2 L22 14 L34 18 L22 22 L18 34 L14 22 L2 18 L14 14 Z"
        fill="#F8BBD0"
        stroke="#F48FB1"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="18" r="3.5" fill="#FFF59D" />
    </svg>
  )
}

export function HoneyJarReward({
  unlocked,
  completedCount,
  totalLevels,
}: HoneyJarRewardProps) {
  return (
    <div className="relative flex flex-col items-center select-none">
      <div
        className={`relative flex h-24 w-24 items-center justify-center transition-transform duration-300 ${
          unlocked ? 'scale-110' : ''
        }`}
      >
        <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-md" aria-hidden="true">
          {/* Sun Rays */}
          <g stroke="#FBC02D" strokeWidth="4.5" strokeLinecap="round" opacity={unlocked ? 1 : 0.78}>
            <line x1="60" y1="6" x2="60" y2="18" />
            <line x1="60" y1="102" x2="60" y2="114" />
            <line x1="6" y1="60" x2="18" y2="60" />
            <line x1="102" y1="60" x2="114" y2="60" />
            <line x1="21" y1="21" x2="30" y2="30" />
            <line x1="90" y1="90" x2="99" y2="99" />
            <line x1="99" y1="21" x2="90" y2="30" />
            <line x1="30" y1="90" x2="21" y2="99" />
          </g>

          {/* Glow Circle */}
          <circle
            cx="60"
            cy="60"
            r="34"
            fill={unlocked ? '#FFE082' : '#FFF3C4'}
            stroke="#F59E0B"
            strokeWidth="3"
          />

          {/* Honey Jar */}
          <rect
            x="43"
            y="45"
            width="34"
            height="38"
            rx="10"
            fill="#F59E0B"
            stroke="#2D3154"
            strokeWidth="3"
          />
          <rect
            x="46"
            y="36"
            width="28"
            height="10"
            rx="4"
            fill="#D97706"
            stroke="#2D3154"
            strokeWidth="2.8"
          />
          {/* Label */}
          <rect x="49" y="57" width="22" height="14" rx="4" fill="#FFF8E1" />
          <path d="M54 64 L66 64" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>

      <span className="-mt-1 rounded-full border-2 border-[#2D3154] bg-white px-2.5 py-0.5 text-xs font-extrabold text-[#2D3154] shadow-sm">
        {unlocked ? 'Complet!' : `${completedCount}/${totalLevels}`}
      </span>
    </div>
  )
}
