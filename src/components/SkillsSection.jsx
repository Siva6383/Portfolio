import { useCallback, useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  SiAxios,
  SiBootstrap,
  SiCss,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiFramer,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";
import "./SkillsSection.css";

/**
 * Easy-to-edit complete skills dock (official brand icon + color + name).
 */
const SKILLS_CONFIG = {
  eyebrow: "Full-Stack Arsenal",
  watermark: "TECHNOLOGIES",
  titleMain: "Skills &",
  titleAccent: "Technologies",
  subtitle: "The languages, frameworks, and tools behind every crafted product.",
  rows: [
    [
      { id: "html5", name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
      { id: "css3", name: "CSS3", Icon: SiCss, color: "#264DE4" },
      { id: "js", name: "JavaScript", Icon: SiJavascript, color: "#D4A100" },
      { id: "ts", name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
      { id: "react", name: "React.js", Icon: SiReact, color: "#0EA5C6" },
      { id: "nextjs", name: "Next.js", Icon: SiNextdotjs, color: "#141110" },
      { id: "tailwind", name: "Tailwind CSS", Icon: SiTailwindcss, color: "#0EA5E9" },
      { id: "bootstrap", name: "Bootstrap", Icon: SiBootstrap, color: "#7952B3" },
    ],
    [
      { id: "node", name: "Node.js", Icon: SiNodedotjs, color: "#3C873A" },
      { id: "express", name: "Express.js", Icon: SiExpress, color: "#141110" },
      { id: "mongo", name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { id: "mongoose", name: "Mongoose", Icon: SiMongoose, color: "#880000" },
      { id: "mysql", name: "MySQL", Icon: SiMysql, color: "#00758F" },
      { id: "firebase", name: "Firebase", Icon: SiFirebase, color: "#E59800" },
      { id: "jwt", name: "JWT Auth", Icon: SiJsonwebtokens, color: "#0099B8" },
      { id: "axios", name: "Axios", Icon: SiAxios, color: "#5A29E4" },
    ],
    [
      { id: "redux", name: "Redux", Icon: SiRedux, color: "#764ABC" },
      { id: "framer", name: "Framer Motion", Icon: SiFramer, color: "#D61F78" },
      { id: "git", name: "Git", Icon: SiGit, color: "#F05032" },
      { id: "github", name: "GitHub", Icon: SiGithub, color: "#181717" },
      { id: "postman", name: "Postman", Icon: SiPostman, color: "#FF6C37" },
      { id: "vite", name: "Vite", Icon: SiVite, color: "#7C3AED" },
      { id: "vercel", name: "Vercel", Icon: SiVercel, color: "#141110" },
      { id: "figma", name: "Figma", Icon: SiFigma, color: "#F24E1E" },
    ],
  ],
};

function hexToRgba(hex, alpha) {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function SkillPill({
  skill,
  colIndex,
  rowCount,
  rowIndex,
  scrollProgress,
  floatDelay,
  floatDuration,
  prefersReduced,
}) {
  const { Icon, color, name } = skill;
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 280, damping: 18, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 280, damping: 18, mass: 0.4 });

  // Bidirectional scroll fan choreography: settles cleanly by progress 0.28-0.36
  // so every row is razor-aligned even when Skills is the bottom section on the page.
  const centerOffset = colIndex - (rowCount - 1) / 2;
  const entryEnd = 0.28 + rowIndex * 0.04;
  const exitStart = 0.68 + rowIndex * 0.03;
  const fanX = useTransform(
    scrollProgress,
    [0.02, entryEnd, exitStart, 0.98],
    [centerOffset * 26, 0, 0, centerOffset * -18],
  );
  const arcY = useTransform(
    scrollProgress,
    [0.02, entryEnd, exitStart, 0.98],
    [22 + Math.abs(centerOffset) * 9, 0, 0, -14 - Math.abs(centerOffset) * 6],
  );
  const pillOpacity = useTransform(
    scrollProgress,
    [0.02, entryEnd - 0.03, exitStart + 0.06, 0.98],
    [0.14, 1, 1, 0.3],
  );
  const pillScale = useTransform(
    scrollProgress,
    [0.02, entryEnd, exitStart + 0.02, 0.98],
    [0.86, 1, 1, 0.92],
  );

  const handleMove = useCallback(
    (event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const px = ((event.clientX - rect.left) / rect.width) * 100;
      const py = ((event.clientY - rect.top) / rect.height) * 100;
      event.currentTarget.style.setProperty("--mx", `${px}%`);
      event.currentTarget.style.setProperty("--my", `${py}%`);

      if (prefersReduced) return;
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      rawX.set(dx * 0.22);
      rawY.set(dy * 0.26);
    },
    [prefersReduced, rawX, rawY],
  );

  const handleLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  const brandVars = {
    "--brand": color,
    "--brand-glow": hexToRgba(color, 0.24),
    "--brand-border": hexToRgba(color, 0.48),
    "--brand-ring": hexToRgba(color, 0.34),
    "--float-delay": `${floatDelay}s`,
    "--float-duration": `${floatDuration}s`,
  };

  return (
    <motion.li
      className="skills-pill-slot"
      style={
        prefersReduced
          ? undefined
          : { x: fanX, y: arcY, opacity: pillOpacity, scale: pillScale }
      }
    >
      <div className="skills-pill__float" style={brandVars}>
        <motion.div
          className="skills-pill"
          style={prefersReduced ? undefined : { x, y }}
          onPointerMove={handleMove}
          onPointerLeave={handleLeave}
          whileTap={{ scale: 0.96 }}
        >
          <span className="skills-pill__glow" aria-hidden="true" />
          <span className="skills-pill__icon">
            <Icon size={26} aria-hidden="true" />
          </span>
          <span className="skills-pill__name">{name}</span>
        </motion.div>
      </div>
    </motion.li>
  );
}

function SkillsSection() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Responsive silk spring synced cleanly with Lenis for smooth scroll & return scroll
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 25,
    mass: 0.32,
  });

  // Background monumental watermark continuous drift
  const watermarkX = useTransform(smoothScroll, [0, 1], [-85, 85]);
  const watermarkOpacity = useTransform(smoothScroll, [0, 0.3, 0.68, 1], [0.03, 0.095, 0.095, 0.03]);

  // Outer stage subtle depth zoom & lift (both scroll down & return scroll)
  const stageScale = useTransform(smoothScroll, [0, 0.3, 0.68, 1], [0.955, 1, 1, 0.968]);
  const stageY = useTransform(smoothScroll, [0, 0.3, 0.68, 1], [36, 0, 0, -28]);

  // Eyebrow, split title convergence & rule draw/retract
  const eyebrowOpacity = useTransform(smoothScroll, [0.04, 0.24, 0.72, 0.94], [0, 1, 1, 0]);
  const eyebrowY = useTransform(smoothScroll, [0.04, 0.25, 0.7, 0.94], [18, 0, 0, -14]);
  const titleLeftX = useTransform(smoothScroll, [0.02, 0.28, 0.66, 0.96], [-48, 0, 0, -32]);
  const titleRightX = useTransform(smoothScroll, [0.02, 0.28, 0.66, 0.96], [48, 0, 0, 32]);
  const titleOpacity = useTransform(smoothScroll, [0.02, 0.25, 0.72, 0.96], [0.15, 1, 1, 0.2]);
  const subtitleOpacity = useTransform(smoothScroll, [0.06, 0.28, 0.68, 0.92], [0, 1, 1, 0]);
  const subtitleY = useTransform(smoothScroll, [0.06, 0.28, 0.68, 0.92], [16, 0, 0, -12]);
  const ruleScale = useTransform(smoothScroll, [0.05, 0.3, 0.66, 0.94], [0, 1, 1, 0]);
  const edgeRuleScale = useTransform(smoothScroll, [0.02, 0.32, 0.66, 0.98], [0.15, 1, 1, 0.2]);

  // Dramatic opposing row sweep + subtle 3D tilt (down & return scroll)
  const scrollRow0 = useTransform(smoothScroll, [0.02, 0.28, 0.66, 0.98], [-90, 0, 0, 62]);
  const scrollRow1 = useTransform(smoothScroll, [0.02, 0.32, 0.68, 0.98], [90, 0, 0, -62]);
  const scrollRow2 = useTransform(smoothScroll, [0.02, 0.36, 0.7, 0.98], [-74, 0, 0, 54]);
  const rowTilt0 = useTransform(smoothScroll, [0.02, 0.28, 0.66, 0.98], [14, 0, 0, -8]);
  const rowTilt1 = useTransform(smoothScroll, [0.02, 0.32, 0.68, 0.98], [12, 0, 0, -8]);
  const rowTilt2 = useTransform(smoothScroll, [0.02, 0.36, 0.7, 0.98], [16, 0, 0, -8]);

  // Cursor-driven horizontal wave parallax across the 3 rows
  const pointerNormX = useMotionValue(0);
  const smoothPointerX = useSpring(pointerNormX, {
    stiffness: 65,
    damping: 24,
    mass: 0.6,
  });

  const cursorRow0 = useTransform(smoothPointerX, [-1, 1], [-16, 16]);
  const cursorRow1 = useTransform(smoothPointerX, [-1, 1], [14, -14]);
  const cursorRow2 = useTransform(smoothPointerX, [-1, 1], [-12, 12]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReduced) return undefined;

    const onMove = (event) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNormX.set(nx);
    };

    const onLeave = () => {
      pointerNormX.set(0);
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [pointerNormX, prefersReduced]);

  const scrollTransforms = [scrollRow0, scrollRow1, scrollRow2];
  const tiltTransforms = [rowTilt0, rowTilt1, rowTilt2];
  const cursorTransforms = [cursorRow0, cursorRow1, cursorRow2];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="skills"
      aria-labelledby="skills-heading"
    >
      {/* Seamless top & bottom scroll-expanding couture bronze hairlines */}
      <motion.span
        className="skills__edge-line skills__edge-line--top"
        style={prefersReduced ? undefined : { scaleX: edgeRuleScale }}
        aria-hidden="true"
      />
      <motion.span
        className="skills__edge-line skills__edge-line--bottom"
        style={prefersReduced ? undefined : { scaleX: edgeRuleScale }}
        aria-hidden="true"
      />

      <div className="skills__ambient" aria-hidden="true">
        <div className="skills__grid-pattern" />
        <div className="skills__aura" />
        <motion.span
          className="skills__watermark"
          style={
            prefersReduced
              ? undefined
              : { x: watermarkX, opacity: watermarkOpacity }
          }
        >
          {SKILLS_CONFIG.watermark}
        </motion.span>
        <div className="skills__grain" />
      </div>

      <motion.div
        className="skills__inner"
        style={prefersReduced ? undefined : { scale: stageScale, y: stageY }}
      >
        {/* Minimal architectural corner hairline ticks framing the luxury showcase */}
        <span className="skills__corner skills__corner--tl" aria-hidden="true" />
        <span className="skills__corner skills__corner--tr" aria-hidden="true" />
        <span className="skills__corner skills__corner--bl" aria-hidden="true" />
        <span className="skills__corner skills__corner--br" aria-hidden="true" />

        <motion.div
          className="skills__eyebrow"
          style={
            prefersReduced
              ? undefined
              : { opacity: eyebrowOpacity, y: eyebrowY }
          }
        >
          <span className="skills__eyebrow-line" aria-hidden="true" />
          <span>{SKILLS_CONFIG.eyebrow}</span>
          <span className="skills__eyebrow-line" aria-hidden="true" />
        </motion.div>

        <h2 id="skills-heading" className="skills__headline">
          <motion.span
            className="skills__title-main"
            style={
              prefersReduced
                ? undefined
                : { x: titleLeftX, opacity: titleOpacity }
            }
          >
            {SKILLS_CONFIG.titleMain}
          </motion.span>{" "}
          <motion.em
            className="skills__title-accent"
            style={
              prefersReduced
                ? undefined
                : { x: titleRightX, opacity: titleOpacity }
            }
          >
            {SKILLS_CONFIG.titleAccent}
          </motion.em>
        </h2>

        <motion.p
          className="skills__subtitle"
          style={
            prefersReduced
              ? undefined
              : { opacity: subtitleOpacity, y: subtitleY }
          }
        >
          {SKILLS_CONFIG.subtitle}
        </motion.p>

        <motion.span
          className="skills__rule"
          style={prefersReduced ? undefined : { scaleX: ruleScale }}
          aria-hidden="true"
        />

        <div className="skills__rows">
          {SKILLS_CONFIG.rows.map((row, rowIndex) => (
            <motion.div
              key={rowIndex}
              className="skills__row-scroll"
              style={
                prefersReduced
                  ? undefined
                  : {
                      x: scrollTransforms[rowIndex],
                      rotateX: tiltTransforms[rowIndex],
                    }
              }
            >
              <motion.ul
                className="skills__row"
                style={
                  prefersReduced
                    ? undefined
                    : { x: cursorTransforms[rowIndex] }
                }
              >
                {row.map((skill, colIndex) => (
                  <SkillPill
                    key={skill.id}
                    skill={skill}
                    colIndex={colIndex}
                    rowCount={row.length}
                    rowIndex={rowIndex}
                    scrollProgress={smoothScroll}
                    floatDelay={-((rowIndex * 1.7 + colIndex * 0.65) % 5)}
                    floatDuration={4.2 + ((rowIndex + colIndex) % 4) * 0.65}
                    prefersReduced={prefersReduced}
                  />
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default SkillsSection;
