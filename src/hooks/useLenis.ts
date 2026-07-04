import { useEffect } from 'react'
import { initSmoothScroll } from '../lib/lenis'

export function useLenis(): void {
  useEffect(() => {
    const cleanup = initSmoothScroll()
    return cleanup
  }, [])
}
