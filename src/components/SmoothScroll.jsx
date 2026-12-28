import { useCallback, useEffect, useRef } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useReducedMotion } from 'framer-motion'
import { SmoothScrollContext } from './smoothScrollContext'

function SmoothScroll({ children }) {
  const prefersReduced = useReducedMotion()
  const lenisRef = useRef(null)

  useEffect(() => {
    if (prefersReduced) {
      lenisRef.current = null
      return undefined
    }

    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.15,
      autoRaf: true,
    })

    lenisRef.current = lenis

    return () => {
      lenisRef.current = null
      lenis.destroy()
    }
  }, [prefersReduced])

  const scrollTo = useCallback(
    (target, options) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { duration: 1.35, ...options })
        return
      }
      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: prefersReduced ? 'auto' : 'smooth' })
        return
      }
      if (target && typeof target.scrollIntoView === 'function') {
        target.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start',
        })
      }
    },
    [prefersReduced],
  )

  return (
    <SmoothScrollContext.Provider value={scrollTo}>
      {children}
    </SmoothScrollContext.Provider>
  )
}

export default SmoothScroll
