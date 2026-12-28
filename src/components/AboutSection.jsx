import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Database,
  Laptop,
  Trophy,
} from "lucide-react";
import aboutPortraitImg from "../assets/about-portrait.png";
import "./AboutSection.css";

/**
 * Easy-to-edit copy and stats for the About Me section.
 */
const ABOUT_CONFIG = {
  // eyebrow: "About Me",
  watermark: "ABOUT ME",
  headlineLine1: "I'm a Full Stack",
  headlineAccent: "Developer",
  bio: "I'm a passionate Full Stack Developer with hands-on experience in building end-to-end web applications using the MERN stack. I enjoy solving real-world problems, writing clean and efficient code, and creating user-friendly, responsive interfaces.",
  techStack: [
    { id: "mern", label: "MERN Stack" },
    { id: "react", label: "React.js" },
    { id: "node", label: "Node.js" },
    { id: "mongo", label: "MongoDB" },
  ],
  stats: [
    {
      id: "internship",
      value: 3,
      suffix: "+",
      decimals: 0,
      label: "Months Internship",
    },
    {
      id: "projects",
      value: 10,
      suffix: "+",
      decimals: 0,
      label: "Projects Completed",
    },
    { id: "cgpa", value: 8.27, suffix: "", decimals: 2, label: "CGPA" },
  ],
  primaryCta: { label: "Explore My Work", href: "#work" },
  badge: "Open to Work",
};

const EASE_EXPO = [0.16, 1, 0.3, 1];

function TechIcon({ id }) {
  if (id === "react") {
    return (
      <svg
        viewBox="0 0 24 24"
        width="17"
        height="17"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="2.1" fill="#3b9ec9" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          stroke="#3b9ec9"
          strokeWidth="1.4"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          stroke="#3b9ec9"
          strokeWidth="1.4"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          stroke="#3b9ec9"
          strokeWidth="1.4"
          transform="rotate(120 12 12)"
        />
      </svg>
    );
  }

  if (id === "node") {
    return (
      <svg
        viewBox="0 0 24 24"
        width="17"
        height="17"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 2.4L20.4 7.2v9.6L12 21.6 3.6 16.8V7.2L12 2.4z"
          stroke="#4d8f3f"
          strokeWidth="1.5"
          fill="rgba(77, 143, 63, 0.1)"
          strokeLinejoin="round"
        />
        <path
          d="M9.6 14.4V9.6l4.8 4.8V9.6"
          stroke="#3b732f"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (id === "mongo") {
    return (
      <Database
        size={16}
        strokeWidth={1.9}
        className="about__tech-icon--mono"
      />
    );
  }

  return (
    <Code2 size={16} strokeWidth={1.9} className="about__tech-icon--mono" />
  );
}

function StatIcon({ id }) {
  if (id === "projects") return <Laptop size={22} strokeWidth={1.75} />;
  if (id === "cgpa") return <Trophy size={22} strokeWidth={1.75} />;
  return <Briefcase size={22} strokeWidth={1.75} />;
}

function AnimatedStatValue({ value, suffix, decimals, prefersReduced }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(
    prefersReduced ? value.toFixed(decimals) : (0).toFixed(decimals),
  );

  useEffect(() => {
    if (!inView || prefersReduced) return undefined;

    const controls = animate(0, value, {
      duration: 1.25,
      ease: EASE_EXPO,
      onUpdate: (latest) => {
        setDisplay(
          decimals > 0 ? latest.toFixed(decimals) : String(Math.round(latest)),
        );
      },
    });

    return () => controls.stop();
  }, [decimals, inView, prefersReduced, value]);

  return (
    <span ref={ref} className="about__stat-value">
      {prefersReduced ? value.toFixed(decimals) : display}
      {suffix}
    </span>
  );
}

function AboutSection() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 28,
    mass: 0.3,
  });

  const watermarkX = useTransform(smoothScroll, [0, 1], [-24, 24]);
  const cardY = useTransform(smoothScroll, [0, 1], [24, -20]);
  const frameY = useTransform(smoothScroll, [0, 1], [14, -28]);
  const portraitY = useTransform(smoothScroll, [0, 1], [16, -10]);

  const handleLinkClick = (event, href) => {
    const target = document.querySelector(href);
    if (!target) {
      event.preventDefault();
    }
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about"
      aria-labelledby="about-heading"
    >
      {/* Seamless warm cream-champagne background & ambient ornaments */}
      <div className="about__ambient" aria-hidden="true">
        <div className="about__glow about__glow--center" />
        <div className="about__glow about__glow--warm" />
        <motion.span
          className="about__watermark"
          style={prefersReduced ? undefined : { x: watermarkX }}
        >
          {ABOUT_CONFIG.watermark}
        </motion.span>
        {/* Minimal top-right dot matrix ornament */}
        <div className="about__dots">
          {Array.from({ length: 15 }).map((_, i) => (
            <span key={i} className="about__dot" />
          ))}
        </div>
        <div className="about__grain" />
      </div>

      <div className="about__container">
        {/* Left column: Headline, bio, tech pills, stats glass card & CTAs */}
        <div className="about__left">
          <motion.div
            className="about__eyebrow"
            initial={prefersReduced ? false : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.75, ease: EASE_EXPO }}
          >
            <span className="about__eyebrow-line" aria-hidden="true" />
            <span>{ABOUT_CONFIG.eyebrow}</span>
          </motion.div>

          <h2 id="about-heading" className="about__headline">
            <span className="about__mask">
              <motion.span
                className="about__headline-top"
                initial={prefersReduced ? false : { y: "108%", opacity: 0 }}
                whileInView={{ y: "0%", opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, ease: EASE_EXPO, delay: 0.05 }}
              >
                {ABOUT_CONFIG.headlineLine1}
              </motion.span>
            </span>
            <span className="about__mask">
              <motion.span
                className="about__headline-accent"
                initial={prefersReduced ? false : { y: "108%", opacity: 0 }}
                whileInView={{ y: "0%", opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.95, ease: EASE_EXPO, delay: 0.14 }}
              >
                {ABOUT_CONFIG.headlineAccent}
              </motion.span>
            </span>
          </h2>

          <motion.p
            className="about__bio"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, ease: EASE_EXPO, delay: 0.22 }}
          >
            {ABOUT_CONFIG.bio}
          </motion.p>

          {/* Tech stack glass pills */}
          <motion.ul
            className="about__pills"
            aria-label="Core technologies"
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EASE_EXPO, delay: 0.3 }}
          >
            {ABOUT_CONFIG.techStack.map((tech) => (
              <li key={tech.id} className="about__pill">
                <TechIcon id={tech.id} />
                <span>{tech.label}</span>
              </li>
            ))}
          </motion.ul>

          {/* 3-column frosted ivory stats card */}
          <motion.div
            className="about__stats"
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, ease: EASE_EXPO, delay: 0.38 }}
          >
            {ABOUT_CONFIG.stats.map((stat) => (
              <div key={stat.id} className="about__stat">
                <span className="about__stat-icon" aria-hidden="true">
                  <StatIcon id={stat.id} />
                </span>
                <AnimatedStatValue
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                  prefersReduced={prefersReduced}
                />
                <span className="about__stat-label">{stat.label}</span>
              </div>
            ))}
          </motion.div>

          {/* Primary CTA */}
          <motion.div
            className="about__actions"
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.8, ease: EASE_EXPO, delay: 0.46 }}
          >
            <a
              href={ABOUT_CONFIG.primaryCta.href}
              onClick={(event) =>
                handleLinkClick(event, ABOUT_CONFIG.primaryCta.href)
              }
              className="about__btn-primary"
            >
              <span>{ABOUT_CONFIG.primaryCta.label}</span>
              <ArrowUpRight
                className="about__btn-arrow"
                size={16}
                strokeWidth={2.1}
              />
            </a>
          </motion.div>
        </div>

        {/* Right column: Pop-out portrait over rounded champagne arch card + floating badge */}
        <div className="about__right">
          {/* Offset bronze hairline frame */}
          <motion.span
            className="about__frame-outline"
            style={prefersReduced ? undefined : { y: frameY }}
            aria-hidden="true"
          />

          {/* Solid warm champagne-sand rounded backing card */}
          <motion.div
            className="about__frame-card"
            style={prefersReduced ? undefined : { y: cardY }}
            aria-hidden="true"
          />

          {/* Transparent portrait rising boldly above the card top edge */}
          <motion.div
            className="about__portrait-wrap"
            style={prefersReduced ? undefined : { y: portraitY }}
            initial={
              prefersReduced ? false : { opacity: 0, y: 32, scale: 1.02 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.05, ease: EASE_EXPO, delay: 0.12 }}
          >
            <img
              src={aboutPortraitImg}
              alt="Kishore S portrait"
              className="about__portrait"
              draggable="false"
            />
          </motion.div>

          {/* Floating frosted glass availability pill */}
          <motion.div
            className="about__badge"
            initial={prefersReduced ? false : { opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, ease: EASE_EXPO, delay: 0.36 }}
          >
            <div className="about__badge-inner">
              <span className="about__badge-dot" aria-hidden="true" />
              <span className="about__badge-text">{ABOUT_CONFIG.badge}</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom cream mist blending portrait torso seamlessly into canvas */}
      <div className="about__bottom-mist" aria-hidden="true" />
    </section>
  );
}

export default AboutSection;
