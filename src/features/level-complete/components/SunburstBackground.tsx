const RAY_COUNT = 16

export function SunburstBackground() {
  const rays = Array.from({ length: RAY_COUNT }, (_, index) => {
    const step = 360 / RAY_COUNT
    const start = ((index * step - step / 4) * Math.PI) / 180
    const end = ((index * step + step / 4) * Math.PI) / 180
    const radius = 150
    const x1 = 50 + radius * Math.cos(start)
    const y1 = 50 + radius * Math.sin(start)
    const x2 = 50 + radius * Math.cos(end)
    const y2 = 50 + radius * Math.sin(end)
    return `50,50 ${x1},${y1} ${x2},${y2}`
  })

  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="100" height="100" fill="#F5F5F5" />
      {rays.map((points) => (
        <polygon key={points} points={points} fill="#FDF0C2" />
      ))}
    </svg>
  )
}
