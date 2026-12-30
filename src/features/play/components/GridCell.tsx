interface GridCellProps {
  id: string
  label: string
  paintHex?: string
  isTarget: boolean
  isWrong: boolean
}

export function GridCell({ id, label, paintHex, isTarget, isWrong }: GridCellProps) {
  const border = isTarget ? 'border-dashed bg-[#FFF6CC]' : 'border-solid'
  const wrong = isWrong ? 'animate-pulse ring-[8px] ring-[#E53935]' : ''

  return (
    <div
      data-drop-cell={id}
      className={`flex h-[150px] w-[150px] items-center justify-center rounded-[14px] border-[5px] border-navy bg-white ${label.length > 1 ? 'text-[52px]' : 'text-[64px]'} leading-none font-bold text-navy transition-colors select-none ${border} ${wrong}`}
      style={paintHex && !isTarget ? { backgroundColor: paintHex } : undefined}
    >
      {label}
    </div>
  )
}
