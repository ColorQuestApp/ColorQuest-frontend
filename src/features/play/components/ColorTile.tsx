import type { HTMLAttributes } from 'react'

interface ColorTileProps extends HTMLAttributes<HTMLDivElement> {
  hex: string
  number: number
  isLifted?: boolean
}

export function ColorTile({ hex, number, isLifted = false, className, style, ...rest }: ColorTileProps) {
  return (
    <div
      {...rest}
      className={`flex h-[118px] w-[118px] items-center justify-center rounded-[14px] border-[5px] border-navy text-[50px] leading-none font-bold text-navy select-none [-webkit-touch-callout:none] ${isLifted ? 'scale-110 shadow-[0_14px_0_rgba(31,58,95,0.25)]' : ''} ${className ?? ''}`}
      style={{ ...style, backgroundColor: hex }}
    >
      {number}
    </div>
  )
}
