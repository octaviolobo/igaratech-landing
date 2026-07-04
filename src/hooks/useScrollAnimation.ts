import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

interface ScrollAnimationOptions {
  y?: number
  duration?: number
  delay?: number
  start?: string
  /** Seletor CSS de filhos para revelar em sequência (stagger) em vez do elemento inteiro */
  childSelector?: string
  stagger?: number
}

export function useScrollAnimation<T extends HTMLElement = HTMLDivElement>({
  y = 40,
  duration = 0.9,
  delay = 0,
  start = 'top 82%',
  childSelector,
  stagger = 0.12,
}: ScrollAnimationOptions = {}) {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const targets = childSelector ? element.querySelectorAll(childSelector) : element
    const hasTargets = childSelector ? (targets as NodeListOf<Element>).length > 0 : true
    if (!hasTargets) return

    if (prefersReducedMotion()) {
      gsap.set(targets, { opacity: 1, y: 0 })
      return
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          ease: 'power3.out',
          stagger: childSelector ? stagger : 0,
          scrollTrigger: {
            trigger: element,
            start,
          },
        },
      )
    }, element)

    return () => context.revert()
  }, [y, duration, delay, start, childSelector, stagger])

  return ref
}
