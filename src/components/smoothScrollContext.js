import { createContext, useContext } from 'react'

export const SmoothScrollContext = createContext(null)

/**
 * Provides a silky scrollTo helper backed by the active Lenis instance.
 */
export function useSmoothScroll() {
  return useContext(SmoothScrollContext)
}
