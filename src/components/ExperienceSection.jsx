import { useCallback, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import "./ExperienceSection.css";

/**
 * Kishore S — Verified Work Experience sourced directly from resume.
 */
const EXPERIENCE_CONFIG = {
  eyebrow: "Career Journey",
  watermark: "EXPERIENCE",
  titleMain: "Work",
  titleAccent: "Experience",
  subtitle:
    "Hands-on industry internships delivering responsive React.js interfaces, Express.js REST APIs, and production-ready database workflows.",
  roles: [
    {
      id: "ocean",
      index: "01",
      role: "Full Stack Developer Intern",
      company: "Ocean Softwares Pvt Ltd",
      location: "Chennai",
      period: "Aug 2026 – Nov 2026",
      summary:
        "Full-stack internship building React.js interfaces and Express.js REST APIs with MySQL and MongoDB.",
      points: [
        "Built reusable React.js components using Hooks and state management for responsive, maintainable interfaces.",
        "Developed Express.js REST API integrations backed by MySQL and MongoDB to store and manage application data.",
        "Maintained Git branching workflows and incorporated code review feedback to improve code quality.",
      ],
      stack: ["React.js", "Express.js", "MySQL", "MongoDB", "Git"],
    },
    {
      id: "tipapps",
      index: "02",
      role: "Web Development Intern",
      company: "TipApps Technologies",
      location: "Srivilliputtur",
      period: "Jun 2025 – Jul 2025",
      summary:
        "Web development internship focused on JavaScript and React.js responsive interfaces with Node.js/Express.js APIs.",
      points: [
        "Implemented responsive JavaScript and React.js interfaces that adapt across screen sizes and devices.",
        "Integrated Node.js/Express.js REST APIs with React.js modules for end-to-end functionality.",
        "Resolved frontend and backend bugs through debugging with GitHub Copilot and Claude, and peer code reviews.",
      ],
      stack: ["JavaScript", "React.js", "Node.js", "Express.js", "REST APIs"],
    },
  ],
};

function TimelineItem({ item, idx, scrollProgress, prefersReduced }) {
  const isRight = idx % 2 === 1;
  const itemRef = useRef(null);

  const { scrollYProgress: itemProgress } = useScroll({
    target: itemRef,
    offset: ["start end", "end start"],
  });

  const smoothItem = useSpring(itemProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.3,
  });

  // Bidirectional scroll & return-scroll slide + depth settle
  const cardX = useTransform(
    smoothItem,
    [0.02, 0.3, 0.72, 0.98],
    [isRight ? 48 : -48, 0, 0, isRight ? 28 : -28],
  );
  const cardY = useTransform(smoothItem, [0.02, 0.3, 0.72, 0.98], [32, 0, 0, -24]);
  const cardOpacity = useTransform(smoothItem, [0.02, 0.26, 0.76, 0.98], [0.18, 1, 1, 0.28]);
  const cardScale = useTransform(smoothItem, [0.02, 0.3, 0.72, 0.98], [0.95, 1, 1, 0.96]);

  // Jewel node lights up cleanly as the vertical spine reaches it
  const threshold = 0.24 + idx * 0.3;
  const nodeScale = useTransform(
    scrollProgress,
    [threshold - 0.1, threshold + 0.06],
    [0.65, 1],
  );
  const nodeOpacity = useTransform(
    scrollProgress,
    [threshold - 0.1, threshold + 0.06],
    [0.35, 1],
  );

  const handlePointerMove = useCallback((event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    event.currentTarget.style.setProperty("--mx", `${x}%`);
    event.currentTarget.style.setProperty("--my", `${y}%`);
  }, []);

  return (
    <div
      ref={itemRef}
      className={`exp-item ${isRight ? "exp-item--right" : "exp-item--left"}`}
    >
      {/* Center illuminated timeline jewel node */}
      <motion.span
        className="exp-item__node"
        aria-hidden="true"
        style={prefersReduced ? undefined : { scale: nodeScale, opacity: nodeOpacity }}
      >
        <span className="exp-item__node-core" />
      </motion.span>

      {/* Connector hairline tick linking node to card */}
      <span className="exp-item__connector" aria-hidden="true" />

      <motion.article
        className="exp-card"
        style={
          prefersReduced
            ? undefined
            : { x: cardX, y: cardY, opacity: cardOpacity, scale: cardScale }
        }
        onPointerMove={prefersReduced ? undefined : handlePointerMove}
      >
        <span className="exp-card__sheen" aria-hidden="true" />

        <div className="exp-card__head">
          <span className="exp-card__index">{item.index}</span>
          <span className="exp-card__period">
            <Calendar size={12} strokeWidth={1.9} aria-hidden="true" />
            <span>{item.period}</span>
          </span>
        </div>

        <h3 className="exp-card__role">{item.role}</h3>

        <div className="exp-card__company-row">
          <span className="exp-card__company">{item.company}</span>
          <span className="exp-card__location">
            <MapPin size={12} strokeWidth={1.9} aria-hidden="true" />
            <span>{item.location}</span>
          </span>
        </div>

        <p className="exp-card__summary">{item.summary}</p>

        <ul className="exp-card__points">
          {item.points.map((point) => (
            <li key={point}>
              <span className="exp-card__diamond" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <ul className="exp-card__stack" aria-label={`${item.company} technologies`}>
          {item.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <span className="exp-card__bottom-rule" aria-hidden="true" />
      </motion.article>
    </div>
  );
}

function ExperienceSection() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const { scrollYProgress: spineRaw } = useScroll({
    target: timelineRef,
    offset: ["start 78%", "end 58%"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.3,
  });

  const smoothSpine = useSpring(spineRaw, {
    stiffness: 130,
    damping: 28,
    mass: 0.28,
  });

  const watermarkX = useTransform(smoothScroll, [0, 1], [-85, 85]);
  const titleLeftX = useTransform(smoothScroll, [0.02, 0.26, 0.72, 0.96], [-44, 0, 0, -28]);
  const titleRightX = useTransform(smoothScroll, [0.02, 0.26, 0.72, 0.96], [44, 0, 0, 28]);
  const titleOpacity = useTransform(smoothScroll, [0.02, 0.22, 0.78, 0.96], [0.16, 1, 1, 0.25]);
  const ruleScale = useTransform(smoothScroll, [0.04, 0.28, 0.72, 0.96], [0, 1, 1, 0]);
  const edgeRuleScale = useTransform(smoothScroll, [0, 0.24, 0.76, 1], [0.16, 1, 1, 0.22]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="exp"
      aria-labelledby="exp-heading"
    >
      <motion.span
        className="exp__edge-line"
        style={prefersReduced ? undefined : { scaleX: edgeRuleScale }}
        aria-hidden="true"
      />

      <div className="exp__ambient" aria-hidden="true">
        <div className="exp__glow exp__glow--left" />
        <div className="exp__glow exp__glow--right" />
        <motion.span
          className="exp__watermark"
          style={prefersReduced ? undefined : { x: watermarkX }}
        >
          {EXPERIENCE_CONFIG.watermark}
        </motion.span>
        <div className="exp__grain" />
      </div>

      <div className="exp__inner">
        <header className="exp__header">
          <div className="exp__eyebrow">
            <span className="exp__eyebrow-line" aria-hidden="true" />
            <span>{EXPERIENCE_CONFIG.eyebrow}</span>
            <span className="exp__eyebrow-line" aria-hidden="true" />
          </div>

          <h2 id="exp-heading" className="exp__headline">
            <motion.span
              className="exp__title-main"
              style={
                prefersReduced
                  ? undefined
                  : { x: titleLeftX, opacity: titleOpacity }
              }
            >
              {EXPERIENCE_CONFIG.titleMain}
            </motion.span>{" "}
            <motion.em
              className="exp__title-accent"
              style={
                prefersReduced
                  ? undefined
                  : { x: titleRightX, opacity: titleOpacity }
              }
            >
              {EXPERIENCE_CONFIG.titleAccent}
            </motion.em>
          </h2>

          <p className="exp__subtitle">{EXPERIENCE_CONFIG.subtitle}</p>

          <motion.span
            className="exp__rule"
            style={prefersReduced ? undefined : { scaleX: ruleScale }}
            aria-hidden="true"
          />
        </header>

        {/* Scroll-illuminated alternating luxury timeline */}
        <div ref={timelineRef} className="exp-timeline">
          <div className="exp-timeline__spine" aria-hidden="true">
            <motion.span
              className="exp-timeline__spine-fill"
              style={prefersReduced ? { scaleY: 1 } : { scaleY: smoothSpine }}
            />
          </div>

          {EXPERIENCE_CONFIG.roles.map((item, idx) => (
            <TimelineItem
              key={item.id}
              item={item}
              idx={idx}
              scrollProgress={smoothSpine}
              prefersReduced={prefersReduced}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;
