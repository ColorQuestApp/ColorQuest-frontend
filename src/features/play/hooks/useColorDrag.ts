import { type PointerEvent as ReactPointerEvent, type RefObject, useEffect, useRef, useState } from 'react'
import { STAGE_WIDTH } from '@/constants/stage'
import { DRAG_THRESHOLD_PX, MIN_DROP_OVERLAP, TILE_SIZE } from '@/features/play/constants/playLayout'

export const DROP_CELL_ATTRIBUTE = 'data-drop-cell'

export interface ActiveDrag {
  colorId: string
  left: number
  top: number
  overCellId: string | null
}

interface PendingDrag {
  pointerId: number
  colorId: string
  startX: number
  startY: number
  grabX: number
  grabY: number
  isDragging: boolean
  overCellId: string | null
}

interface UseColorDragOptions {
  stageRef: RefObject<HTMLElement | null>
  onDrop: (colorId: string, cellId: string) => void
}

function getOverlap(a: DOMRect, b: DOMRect): number {
  const width = Math.min(a.right, b.right) - Math.max(a.left, b.left)
  const height = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)
  return width > 0 && height > 0 ? width * height : 0
}

export function useColorDrag({ stageRef, onDrop }: UseColorDragOptions) {
  const [drag, setDrag] = useState<ActiveDrag | null>(null)
  const pendingRef = useRef<PendingDrag | null>(null)
  const onDropRef = useRef(onDrop)
  const stopListeningRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    onDropRef.current = onDrop
  })

  useEffect(() => () => stopListeningRef.current?.(), [])

  function getStageMetrics() {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return null
    return { rect, scale: rect.width / STAGE_WIDTH }
  }

  function findBestCell(tileRect: DOMRect): string | null {
    let bestId: string | null = null
    let bestOverlap = tileRect.width * tileRect.height * MIN_DROP_OVERLAP
    for (const cell of document.querySelectorAll<HTMLElement>(`[${DROP_CELL_ATTRIBUTE}]`)) {
      const overlap = getOverlap(tileRect, cell.getBoundingClientRect())
      if (overlap > bestOverlap) {
        bestOverlap = overlap
        bestId = cell.getAttribute(DROP_CELL_ATTRIBUTE)
      }
    }
    return bestId
  }

  function computeDrag(pending: PendingDrag, clientX: number, clientY: number): ActiveDrag | null {
    const metrics = getStageMetrics()
    if (!metrics) return null
    const { rect, scale } = metrics
    const left = (clientX - rect.left) / scale - pending.grabX
    const top = (clientY - rect.top) / scale - pending.grabY
    const size = TILE_SIZE * scale
    const tileRect = new DOMRect(rect.left + left * scale, rect.top + top * scale, size, size)
    return { colorId: pending.colorId, left, top, overCellId: findBestCell(tileRect) }
  }

  function finish(event: PointerEvent, shouldDrop: boolean) {
    const pending = pendingRef.current
    if (!pending || pending.pointerId !== event.pointerId) return
    stopListeningRef.current?.()
    pendingRef.current = null
    setDrag(null)
    if (!shouldDrop || !pending.isDragging) return
    const cellId = computeDrag(pending, event.clientX, event.clientY)?.overCellId ?? pending.overCellId
    if (cellId) onDropRef.current(pending.colorId, cellId)
  }

  function handleMove(event: PointerEvent) {
    const pending = pendingRef.current
    if (!pending || pending.pointerId !== event.pointerId) return
    if (!pending.isDragging) {
      const distance = Math.hypot(event.clientX - pending.startX, event.clientY - pending.startY)
      if (distance < DRAG_THRESHOLD_PX) return
      pending.isDragging = true
    }
    const next = computeDrag(pending, event.clientX, event.clientY)
    pending.overCellId = next?.overCellId ?? null
    setDrag(next)
  }

  function listen() {
    const handleUp = (event: PointerEvent) => finish(event, true)
    const handleCancel = (event: PointerEvent) => finish(event, false)
    const handleBlur = () => {
      stopListeningRef.current?.()
      pendingRef.current = null
      setDrag(null)
    }

    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerup', handleUp)
    window.addEventListener('pointercancel', handleCancel)
    window.addEventListener('blur', handleBlur)
    stopListeningRef.current = () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerup', handleUp)
      window.removeEventListener('pointercancel', handleCancel)
      window.removeEventListener('blur', handleBlur)
      stopListeningRef.current = null
    }
  }

  function getTileHandlers(colorId: string) {
    return {
      onPointerDown(event: ReactPointerEvent<HTMLElement>) {
        if (pendingRef.current || (event.pointerType === 'mouse' && event.button !== 0)) return
        event.preventDefault()
        const metrics = getStageMetrics()
        if (!metrics) return
        const tileRect = event.currentTarget.getBoundingClientRect()
        pendingRef.current = {
          pointerId: event.pointerId,
          colorId,
          startX: event.clientX,
          startY: event.clientY,
          grabX: (event.clientX - tileRect.left) / metrics.scale,
          grabY: (event.clientY - tileRect.top) / metrics.scale,
          isDragging: false,
          overCellId: null,
        }
        listen()
      },
    }
  }

  return { drag, getTileHandlers }
}
