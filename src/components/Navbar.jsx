import { useCallback, useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion'
import { useSmoothScroll } from './smoothScrollContext'
import './Navbar.css'

/**
 * Easy-to-edit navigation links.
 * Add or rename items as you build out the remaining portfolio sections.
 */
const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

const EASE_EXPO = [0.16, 1, 0.3, 1]

function Navbar() {
  const [activeId, setActiveId] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const prefersReduced = useReducedMotion()
  const scrollTo = useSmoothScroll()
  const headerRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 36)

      // Live scroll-spy for sections currently mounted in the DOM
      const probe = y + window.innerHeight * 0.38
      let current = 'home'
      for (const item of NAV_ITEMS) {
        const section = document.getElementById(item.id)
        if (section && section.offsetTop <= probe) {
          current = item.id
        }
      }
      setActiveId(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }

    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMobileOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [mobileOpen])

  const handleNavClick = useCallback((event, id, href) => {
    setActiveId(id)
    setMobileOpen(false)

    if (id === 'home') {
      event.preventDefault()
      if (scrollTo) {
        scrollTo(0, { duration: 1.3 })
      } else {
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
      }
      return
    }

    const target = document.querySelector(href)
    if (!target) {
      // Future sections aren't built yet — avoid jumping the URL hash.
      event.preventDefault()
      return
    }
    event.preventDefault()
    if (scrollTo) {
      scrollTo(target, { duration: 1.35 })
    } else {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' })
    }
  }, [prefersReduced, scrollTo])

  return (
    <header
      ref={headerRef}
      className={`lux-nav-header ${scrolled ? 'lux-nav-header--scrolled' : ''} ${
        mobileOpen ? 'lux-nav-header--open' : ''
      }`}
    >
      <motion.nav
        aria-label="Primary navigation"
        className="lux-nav"
        initial={prefersReduced ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE_EXPO, delay: 0.08 }}
      >
        <span className="lux-nav__rule lux-nav__rule--left" aria-hidden="true" />

        {/* Desktop quiet-luxury centered links */}
        <ul className="lux-nav__list lux-nav__desktop">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            return (
              <li key={item.id} className="lux-nav__item">
                <a
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`lux-nav__link ${isActive ? 'lux-nav__link--active' : ''}`}
                  onClick={(event) => handleNavClick(event, item.id, item.href)}
                >
                  <span className="lux-nav__label">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="luxNavActiveLine"
                      className="lux-nav__active-line"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 320, damping: 32, mass: 0.8 }
                      }
                      aria-hidden="true"
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Mobile minimal centered menu trigger (no logo, no bubble) */}
        <button
          type="button"
          className="lux-nav__menu-btn lux-nav__mobile"
          aria-expanded={mobileOpen}
          aria-controls="lux-mobile-menu"
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span>{mobileOpen ? 'Close' : 'Menu'}</span>
        </button>

        <span className="lux-nav__rule lux-nav__rule--right" aria-hidden="true" />
      </motion.nav>

      {/* Mobile full-width editorial silk menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="lux-mobile-menu"
            className="lux-mobile-panel lux-nav__mobile"
            initial={prefersReduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: EASE_EXPO }}
          >
            <ul className="lux-mobile-panel__list">
              {NAV_ITEMS.map((item, index) => {
                const isActive = activeId === item.id
                return (
                  <motion.li
                    key={item.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      ease: EASE_EXPO,
                      delay: 0.04 + index * 0.045,
                    }}
                  >
                    <a
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`lux-mobile-panel__link ${
                        isActive ? 'lux-mobile-panel__link--active' : ''
                      }`}
                      onClick={(event) => handleNavClick(event, item.id, item.href)}
                    >
                      <span className="lux-mobile-panel__index">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="lux-mobile-panel__word">{item.label}</span>
                    </a>
                  </motion.li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
