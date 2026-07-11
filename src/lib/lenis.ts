import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap'

let lenis: Lenis | null = null

type ScrollTarget = string | number | HTMLElement

export function scrollToTarget(target: ScrollTarget): void {
  if (lenis) {
    lenis.scrollTo(target)
    return
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' })
    return
  }

  const element = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
  element?.scrollIntoView({ behavior: 'smooth' })
}

function handleAnchorClick(event: MouseEvent): void {
  const target = event.target
  if (!(target instanceof Element)) return

  const anchor = target.closest('a[href^="#"]')
  if (!anchor) return

  const href = anchor.getAttribute('href')
  if (!href || href.length < 2) return

  const targetElement = document.querySelector<HTMLElement>(href)
  if (!targetElement) return

  event.preventDefault()
  scrollToTarget(targetElement)
}

export function initSmoothScroll(): () => void {
  document.addEventListener('click', handleAnchorClick)

  if (prefersReducedMotion()) {
    return () => {
      document.removeEventListener('click', handleAnchorClick)
    }
  }

  lenis = new Lenis({
    duration: 1.6,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    touchMultiplier: 1.4,
  })

  lenis.on('scroll', () => ScrollTrigger.update())

  const update = (time: number) => {
    lenis?.raf(time * 1000)
  }

  gsap.ticker.add(update)
  gsap.ticker.lagSmoothing(0)

  return () => {
    document.removeEventListener('click', handleAnchorClick)
    gsap.ticker.remove(update)
    lenis?.destroy()
    lenis = null
  }
}
