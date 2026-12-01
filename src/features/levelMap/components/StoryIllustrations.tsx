import honeyJarImage from '@/assets/images/honey-jar.png'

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
        fill={filled ? '#FFD23F' : '#E2E8F0'}
        stroke={filled ? '#1F3A5F' : '#94A3B8'}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function BearIllustration({ className = 'h-[170px] w-auto' }: IllustrationProps) {
  return <img src="/bear1.png" alt="" aria-hidden="true" className={className} />
}

export function MashaIllustration({ className = 'h-[190px] w-auto' }: IllustrationProps) {
  return <img src="/masha1.png" alt="" aria-hidden="true" className={className} />
}

export function TreeIllustration({ className = 'w-[120px] h-[135px]' }: IllustrationProps) {
  return (
    <svg viewBox="0 0 120 140" className={className} aria-hidden="true">
      <rect
        x="51"
        y="84"
        width="18"
        height="48"
        rx="6"
        fill="#8D6E63"
        stroke="#1F3A5F"
        strokeWidth="3.5"
      />
      <circle cx="42" cy="64" r="26" fill="#59B85D" stroke="#1F3A5F" strokeWidth="3.5" />
      <circle cx="78" cy="64" r="26" fill="#59B85D" stroke="#1F3A5F" strokeWidth="3.5" />
      <circle cx="60" cy="42" r="30" fill="#6BD06F" stroke="#1F3A5F" strokeWidth="3.5" />
      <circle cx="52" cy="34" r="10" fill="#8EE391" opacity="0.75" />
    </svg>
  )
}

export function MeadowFlower({ className = 'w-9 h-9' }: IllustrationProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="10" r="6" fill="#FFFFFF" />
      <circle cx="30" cy="20" r="6" fill="#FFFFFF" />
      <circle cx="20" cy="30" r="6" fill="#FFFFFF" />
      <circle cx="10" cy="20" r="6" fill="#FFFFFF" />
      <circle cx="20" cy="20" r="5" fill="#FFD23F" />
    </svg>
  )
}

export function MeadowSparkle({ className = 'w-8 h-8' }: IllustrationProps) {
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
        className={`relative flex h-[116px] w-[116px] items-center justify-center transition-transform duration-300 ${
          unlocked ? 'scale-110' : ''
        }`}
      >
        <svg
          viewBox="0 0 120 120"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <g stroke="#FFD23F" strokeWidth="5" strokeLinecap="round" opacity={unlocked ? 1 : 0.8}>
            <line x1="60" y1="4" x2="60" y2="16" />
            <line x1="60" y1="104" x2="60" y2="116" />
            <line x1="4" y1="60" x2="16" y2="60" />
            <line x1="104" y1="60" x2="116" y2="60" />
            <line x1="20" y1="20" x2="29" y2="29" />
            <line x1="91" y1="91" x2="100" y2="100" />
            <line x1="100" y1="20" x2="91" y2="29" />
            <line x1="29" y1="91" x2="20" y2="100" />
          </g>
          <circle
            cx="60"
            cy="60"
            r="38"
            fill={unlocked ? '#FFE082' : '#FFF3C4'}
            stroke="#F59E0B"
            strokeWidth="3.5"
          />
        </svg>

        <img
          src={honeyJarImage}
          alt=""
          aria-hidden="true"
          className="relative z-10 h-[76px] w-auto drop-shadow-sm"
        />
      </div>

      <span className="-mt-2 z-20 rounded-full border-[3px] border-navy bg-white px-3 py-0.5 text-[15px] font-bold text-navy shadow-sm">
        {unlocked ? 'Complet!' : `${completedCount}/${totalLevels}`}
      </span>
    </div>
  )
}
