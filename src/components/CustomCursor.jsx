import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    const ok =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!ok) return

    const root = document.documentElement
    root.classList.add('has-cursor')

    let x = -100
    let y = -100
    let rx = -100
    let ry = -100
    let shown = false
    let raf = 0

    const onMove = (e) => {
      x = e.clientX
      y = e.clientY
      if (!shown) {
        shown = true
        rx = x
        ry = y
        dot.current.style.opacity = '1'
        ring.current.style.opacity = '1'
      }
      const el = e.target instanceof Element ? e.target : null
      const isText = el?.closest('input, textarea, select')
      const isLink = el?.closest('a, button, [role="button"], [data-cursor], label, summary')
      ring.current.dataset.state = isText ? 'text' : isLink ? 'link' : 'idle'
    }

    const onDown = () => {
      ring.current.dataset.press = '1'
    }
    const onUp = () => {
      delete ring.current.dataset.press
    }
    const onLeave = () => {
      shown = false
      dot.current.style.opacity = '0'
      ring.current.style.opacity = '0'
    }

    const tick = () => {
      rx += (x - rx) * 0.18
      ry += (y - ry) * 0.18
      dot.current.style.transform = `translate3d(${x - 3}px, ${y - 3}px, 0)`
      ring.current.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    root.addEventListener('mouseleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      root.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      root.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <>
      <div
        ref={ring}
        data-state="idle"
        aria-hidden="true"
        className="group pointer-events-none fixed top-0 left-0 opacity-0 transition-opacity duration-300"
        style={{ zIndex: 9999 }}
      >
        <div className="h-9 w-9 rounded-full border border-violet/60 transition-[transform,background-color,opacity] duration-300 ease-out group-data-[press]:scale-75 group-data-[state=link]:scale-175 group-data-[state=link]:bg-violet/15 group-data-[state=text]:scale-50 group-data-[state=text]:opacity-0" />
      </div>
      <div
        ref={dot}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-violet opacity-0 transition-opacity duration-300"
        style={{ zIndex: 9999 }}
      />
    </>
  )
}