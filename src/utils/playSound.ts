// Un singur sunet odata: cand pornesti altul, cel vechi se opreste
let currentAudio: HTMLAudioElement | null = null

export function stopSound(audio?: HTMLAudioElement | null) {
  // fara parametru opreste orice; cu parametru, doar daca acela canta acum
  if (audio && !Object.is(audio, currentAudio)) return
  currentAudio?.pause()
  currentAudio = null
}

export function playSound(src: string): HTMLAudioElement {
  stopSound()
  const audio = new Audio(src)
  currentAudio = audio
  void audio.play().catch(() => {
    // unele browsere blocheaza sunetul; nu stricam jocul din cauza asta
  })
  return audio
}