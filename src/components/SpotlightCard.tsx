import { useRef, type ReactNode, type CSSProperties } from 'react'

/**
 * Lightweight pointer-follow spotlight. Updates two CSS vars (--mx/--my) on
 * mousemove so the `.spotlight` glow tracks the cursor. No re-renders, no
 * timers — and the glow is purely decorative so reduced-motion users lose
 * nothing essential.
 */
export function SpotlightCard({
  as: Tag = 'div',
  className = '',
  children,
  style,
  ...rest
}: {
  as?: 'div' | 'article' | 'li'
  className?: string
  children: ReactNode
  style?: CSSProperties
} & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null)

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  const Component = Tag as 'div'
  return (
    <Component
      ref={ref as React.Ref<HTMLDivElement>}
      onMouseMove={onMove}
      className={`spotlight ${className}`}
      style={style}
      {...rest}
    >
      {children}
    </Component>
  )
}
