import { useCallback, useEffect, useRef } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import portraitImg from '../assets/portrait.png'
import { useSmoothScroll } from './smoothScrollContext'
import './HeroBanner.css'

/**
 * Easy-to-edit identity and copy configuration for the hero banner.
 */
const HERO_CONFIG = {
  backdropWord: 'Kishore S',
  kicker: 'Creative Developer & Designer',
  headlineTop: 'Crafting',
  headlineAccent: 'cinematic',
  headlineBottom: 'digital experiences.',
  subtitle:
    'Design-driven web interfaces, fluid motion choreography, and sharp engineering built to leave a lasting impression.',
  primaryCta: { label: 'Explore Work', href: '#projects' },
  secondaryCta: { label: "Let's Talk", href: '#contact' },
  specs: [
    { label: 'Focus', value: 'UI · Motion · Web' },
    { label: 'Craft', value: 'React · Full-Stack' },
    { label: 'Based', value: 'Remote Worldwide' },
  ],
}

const EASE_EXPO = [0.16, 1, 0.3, 1]

function MagneticButton({ children, className, href, onClick }) {
  const prefersReduced = useReducedMotion()
  const ref = useRef(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.4 })
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.4 })

  const handleMove = useCallback(
    (event) => {
      if (prefersReduced || !ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const offsetX = event.clientX - (rect.left + rect.width / 2)
      const offsetY = event.clientY - (rect.top + rect.height / 2)
      rawX.set(offsetX * 0.22)
      rawY.set(offsetY * 0.22)
    },
    [prefersReduced, rawX, rawY],
  )

  const handleLeave = useCallback(() => {
    rawX.set(0)
    rawY.set(0)
  }, [rawX, rawY])

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      className={className}
      style={{ x, y }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileTap={{ scale: 0.96 }}
    >
      {children}
    </motion.a>
  )
}

function HeroBanner() {
  const sectionRef = useRef(null)
  const prefersReduced = useReducedMotion()
  const scrollTo = useSmoothScroll()

  const normX = useMotionValue(0)
  const normY = useMotionValue(0)
  const spotX = useMotionValue(50)
  const spotY = useMotionValue(42)

  const smoothNormX = useSpring(normX, { stiffness: 70, damping: 24, mass: 0.6 })
  const smoothNormY = useSpring(normY, { stiffness: 70, damping: 24, mass: 0.6 })
  const smoothSpotX = useSpring(spotX, { stiffness: 90, damping: 26, mass: 0.4 })
  const smoothSpotY = useSpring(spotY, { stiffness: 90, damping: 26, mass: 0.4 })

  const wordX = useTransform(smoothNormX, [-1, 1], [18, -18])
  const wordY = useTransform(smoothNormY, [-1, 1], [10, -10])
  const portraitX = useTransform(smoothNormX, [-1, 1], [-8, 8])
  const portraitY = useTransform(smoothNormY, [-1, 1], [-5, 5])
  const leftAuraX = useTransform(smoothNormX, [-1, 1], [-18, 12])
  const rightAuraX = useTransform(smoothNormX, [-1, 1], [-12, 18])

  const gridMask = useMotionTemplate`radial-gradient(500px circle at ${smoothSpotX}% ${smoothSpotY}%, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.35) 40%, transparent 72%)`
  const spotlightBg = useMotionTemplate`radial-gradient(560px circle at ${smoothSpotX}% ${smoothSpotY}%, rgba(186, 52, 112, 0.085) 0%, rgba(154, 114, 78, 0.065) 40%, transparent 74%)`

  useEffect(() => {
    const el = sectionRef.current
    if (!el || prefersReduced) return

    const handlePointerMove = (event) => {
      const rect = el.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      const px = (event.clientX - rect.left) / rect.width
      const py = (event.clientY - rect.top) / rect.height
      normX.set(px * 2 - 1)
      normY.set(py * 2 - 1)
      spotX.set(px * 100)
      spotY.set(py * 100)
    }

    const handlePointerLeave = () => {
      normX.set(0)
      normY.set(0)
      spotX.set(50)
      spotY.set(42)
    }

    el.addEventListener('pointermove', handlePointerMove, { passive: true })
    el.addEventListener('pointerleave', handlePointerLeave)
    return () => {
      el.removeEventListener('pointermove', handlePointerMove)
      el.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [normX, normY, prefersReduced, spotX, spotY])

  const handleCtaScroll = useCallback(
    (event, href) => {
      const target = document.querySelector(href)
      if (!target) return
      event.preventDefault()
      if (scrollTo) {
        scrollTo(target, { duration: href === '#contact' ? 1.5 : 1.35 })
      } else {
        target.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start',
        })
      }
    },
    [prefersReduced, scrollTo],
  )

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero"
      aria-label="Portfolio hero banner"
    >
      {/* Layer 0: Studio cyclorama, grid & rim-matched silk washes */}
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__grid-base" />
        <motion.div
          className="hero__grid-spotlight"
          style={{ maskImage: gridMask, WebkitMaskImage: gridMask }}
        />

        <motion.div
          className="hero__aura-track hero__aura-track--magenta"
          style={prefersReduced ? undefined : { x: leftAuraX }}
        >
          <div className="hero__aura hero__aura--magenta" />
        </motion.div>
        <motion.div
          className="hero__aura-track hero__aura-track--violet"
          style={prefersReduced ? undefined : { x: rightAuraX }}
        >
          <div className="hero__aura hero__aura--violet" />
        </motion.div>
        <div className="hero__aura hero__aura--warm" />
        <motion.div
          className="hero__cursor-bloom"
          style={{ background: spotlightBg }}
        />
        <div className="hero__horizon-line" />
        <div className="hero__vignette" />
      </div>

      {/* Layer 1: Monumental static backdrop word strictly contained inside Hero */}
      <motion.div
        className="hero__backdrop-word-wrap"
        aria-hidden="true"
        style={prefersReduced ? undefined : { x: wordX, y: wordY }}
      >
        <motion.span
          className="hero__backdrop-word"
          initial={prefersReduced ? false : { opacity: 0, y: 42, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.25, ease: EASE_EXPO, delay: 0.08 }}
        >
          {HERO_CONFIG.backdropWord}
        </motion.span>
      </motion.div>

      {/* Layer 2: Transparent portrait centerpiece */}
      <motion.div
        className="hero__portrait-stage"
        style={prefersReduced ? undefined : { x: portraitX, y: portraitY }}
        initial={prefersReduced ? false : { opacity: 0, y: 38, scale: 1.03 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.15, ease: EASE_EXPO, delay: 0.14 }}
      >
        <img
          src={portraitImg}
          alt={`${HERO_CONFIG.backdropWord} portrait`}
          className="hero__portrait"
          draggable="false"
        />
        <div className="hero__portrait-fade" aria-hidden="true" />
      </motion.div>

      {/* Layer 3: Asymmetric foreground editorial copy & actions */}
      <div className="hero__foreground">
        <div className="hero__copy">
          <motion.div
            className="hero__kicker"
            initial={prefersReduced ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: EASE_EXPO, delay: 0.38 }}
          >
            <span className="hero__kicker-line" aria-hidden="true" />
            <span>{HERO_CONFIG.kicker}</span>
          </motion.div>

          <h1 className="hero__headline">
            <span className="hero__headline-mask">
              <motion.span
                className="hero__headline-row"
                initial={prefersReduced ? false : { y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.95, ease: EASE_EXPO, delay: 0.44 }}
              >
                <span>{HERO_CONFIG.headlineTop}</span>{' '}
                <em className="hero__headline-accent">{HERO_CONFIG.headlineAccent}</em>
              </motion.span>
            </span>
            <span className="hero__headline-mask">
              <motion.span
                className="hero__headline-row"
                initial={prefersReduced ? false : { y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.95, ease: EASE_EXPO, delay: 0.54 }}
              >
                {HERO_CONFIG.headlineBottom}
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero__subtitle"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE_EXPO, delay: 0.66 }}
          >
            {HERO_CONFIG.subtitle}
          </motion.p>
        </div>

        <motion.div
          className="hero__actions-panel"
          initial={prefersReduced ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE_EXPO, delay: 0.6 }}
        >
          <div className="hero__cta-row">
            <MagneticButton
              href={HERO_CONFIG.primaryCta.href}
              onClick={(event) => handleCtaScroll(event, HERO_CONFIG.primaryCta.href)}
              className="hero__btn hero__btn--primary"
            >
              <span>{HERO_CONFIG.primaryCta.label}</span>
              <ArrowUpRight className="hero__btn-icon" size={16} strokeWidth={2.2} />
            </MagneticButton>

            <a
              href={HERO_CONFIG.secondaryCta.href}
              onClick={(event) => handleCtaScroll(event, HERO_CONFIG.secondaryCta.href)}
              className="hero__btn hero__btn--glass"
            >
              <Mail size={15} strokeWidth={1.8} />
              <span>{HERO_CONFIG.secondaryCta.label}</span>
            </a>
          </div>

          <dl className="hero__specs">
            {HERO_CONFIG.specs.map((spec) => (
              <div className="hero__spec-item" key={spec.label}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>

      {/* Bottom-center scroll cue */}
      <motion.div
        className="hero__scroll-cue"
        aria-hidden="true"
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.95 }}
      >
        <span className="hero__scroll-label">Scroll</span>
        <span className="hero__scroll-track">
          <span className="hero__scroll-beam" />
        </span>
      </motion.div>

      <div className="hero__grain" aria-hidden="true" />
    </section>
  )
}

export default HeroBanner
