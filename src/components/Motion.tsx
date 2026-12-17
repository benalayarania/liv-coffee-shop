'use client'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, type ReactNode } from 'react'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)
const motionOk = '(prefers-reduced-motion: no-preference)'

/** Smooth scrolling, tied to GSAP's clock. Off when the visitor prefers less motion. */
export function SmoothScroll() {
  const path = usePathname()
  const lenis = useRef<Lenis | null>(null)
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add(motionOk, () => {
      const l = new Lenis({ anchors: true })
      lenis.current = l
      const tick = (time: number) => l.raf(time * 1000)
      l.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
      return () => {
        gsap.ticker.remove(tick)
        l.destroy()
        lenis.current = null
      }
    })
    return () => mm.revert()
  }, [])
  useEffect(() => {
    if (!window.location.hash) lenis.current?.scrollTo(0, { immediate: true })
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 250)
    return () => window.clearTimeout(id)
  }, [path])
  return null
}

/**
 * Scroll reveal. Content is in the HTML and visible by default; only what is still
 * below the fold when the page loads gets animated, so nothing depends on JavaScript.
 */
export function Reveal({ children, className, stagger }: { children: ReactNode; className?: string; stagger?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current!
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return
    const mm = gsap.matchMedia()
    mm.add(motionOk, () => {
      gsap.from(stagger ? Array.from(el.children) : el, {
        y: 44, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: stagger ? 0.08 : 0, clearProps: 'all',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    })
    return () => mm.revert()
  }, [stagger])
  return <div ref={ref} className={className}>{children}</div>
}

/** Picture that opens from a mask and drifts slowly while scrolling. `still` skips the drift, which zooms in and would crop a photo. */
export function Parallax({ children, className, still }: { children: ReactNode; className?: string; still?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current!
    const mm = gsap.matchMedia()
    mm.add(motionOk, () => {
      if (!still) gsap.fromTo(el.firstElementChild, { yPercent: -6, scale: 1.14 }, { yPercent: 6, scale: 1.14, ease: 'none', scrollTrigger: { trigger: el, scrub: true } })
      if (el.getBoundingClientRect().top > window.innerHeight * 0.95) {
        gsap.from(el, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.2, ease: 'power4.out', clearProps: 'clipPath', scrollTrigger: { trigger: el.parentElement!, start: 'top 75%', once: true } })
      }
    })
    return () => mm.revert()
  }, [still])
  return <div ref={ref} className={`parallax ${className ?? ''}`}><div>{children}</div></div>
}
