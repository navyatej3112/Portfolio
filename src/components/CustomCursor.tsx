import { useEffect, useRef } from 'react'

/**
 * Premium custom cursor: a glowing dot that tracks the pointer instantly plus a
 * soft glass ring that trails behind and expands over interactive elements.
 *
 * Performance: a single rAF loop writes `transform` directly to two refs — no
 * React state, so it never re-renders. Both layers are `pointer-events: none`,
 * so clicks, links, and text selection are untouched.
 *
 * Accessibility: only enabled on fine-pointer (mouse) devices with hover and no
 * reduced-motion preference. Touch/tablet and reduced-motion users keep the
 * native cursor (also enforced via CSS media queries as a safety net).
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const canHover = window.matchMedia('(hover: hover)').matches
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || !canHover || reduceMotion) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    document.documentElement.classList.add('cursor-none')

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let ringX = mouseX
    let ringY = mouseY
    let scale = 1
    let visible = false
    let active = false
    let down = false
    let raf = 0

    const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label, summary, .cursor-hover'

    const show = () => {
      if (visible) return
      visible = true
      dot.style.opacity = '1'
      ring.style.opacity = '1'
    }

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      show()
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
    }

    const onOver = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.(INTERACTIVE)) {
        active = true
        ring.classList.add('cursor-ring--active')
        dot.classList.add('cursor-dot--active')
      }
    }
    const onOut = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.(INTERACTIVE)) {
        active = false
        ring.classList.remove('cursor-ring--active')
        dot.classList.remove('cursor-dot--active')
      }
    }

    const onDown = () => { down = true }
    const onUp = () => { down = false }
    const onLeave = () => {
      visible = false
      dot.style.opacity = '0'
      ring.style.opacity = '0'
    }

    const render = () => {
      // Ring trails behind the dot with eased interpolation.
      ringX += (mouseX - ringX) * 0.18
      ringY += (mouseY - ringY) * 0.18
      // Expand over interactive targets; squash slightly while pressed.
      const target = (active ? 2.4 : 1) * (down ? 0.82 : 1)
      scale += (target - scale) * 0.2
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`
      raf = requestAnimationFrame(render)
    }
    raf = requestAnimationFrame(render)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver, { passive: true })
    document.addEventListener('mouseout', onOut, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.documentElement.classList.remove('cursor-none')
    }
  }, [])

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  )
}
