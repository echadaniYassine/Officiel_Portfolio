import { useEffect, useRef } from 'react'

const FOCUSABLE = 'a[href], button:not([disabled]), input, [tabindex="0"]'

/**
 * Keyboard behaviour of the panel. Escape closes it. While it covers the whole
 * screen, Tab stays inside and the page behind does not scroll.
 */
export function useDialog({ open, modal, onClose }) {
  const panel = useRef(null)

  useEffect(() => {
    if (!open || !modal) return undefined
    const { overflow } = document.documentElement.style
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = overflow
    }
  }, [open, modal])

  function onKeyDown(event) {
    if (event.key === 'Escape') {
      event.stopPropagation()
      onClose()
      return
    }
    if (event.key !== 'Tab' || !modal) return
    const stops = [...panel.current.querySelectorAll(FOCUSABLE)]
    const [first, last] = event.shiftKey ? [stops.at(-1), stops[0]] : [stops[0], stops.at(-1)]
    if (document.activeElement === last || !panel.current.contains(document.activeElement)) {
      event.preventDefault()
      first.focus()
    }
  }

  return { panel, onKeyDown }
}
