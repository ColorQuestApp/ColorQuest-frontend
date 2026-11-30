import JSConfetti from 'js-confetti'
import { useEffect } from 'react'

const COLORS = ['#E8559A', '#3B82E0', '#FF9A2E', '#FFD23F', '#7FD36B']
const REPEAT_EVERY_MS = 4000

export function Confetti() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const confetti = new JSConfetti()
    const burst = (confettiNumber: number) =>
      void confetti.addConfetti({ confettiColors: COLORS, confettiNumber, confettiRadius: 5 })

    burst(200)
    const intervalId = window.setInterval(() => burst(80), REPEAT_EVERY_MS)

    return () => {
      window.clearInterval(intervalId)
      confetti.destroyCanvas()
    }
  }, [])

  return null
}