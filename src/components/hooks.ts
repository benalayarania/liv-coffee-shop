'use client'
import { useEffect, useState, useSyncExternalStore, type RefObject } from 'react'

const query = '(prefers-reduced-motion: reduce)'
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(query)
  m.addEventListener('change', cb)
  return () => m.removeEventListener('change', cb)
}
export const useReducedMotionPref = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false)

export function useInView(ref: RefObject<Element | null>, margin = '0px', once = false) {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(([e]) => {
      setSeen(e.isIntersecting)
      if (e.isIntersecting && once) io.disconnect()
    }, { rootMargin: margin })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [ref, margin, once])
  return seen
}
