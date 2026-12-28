import { useCallback, useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import "./CredentialsSection.css";

/**
 * Kishore S — Verified Education & Certifications from resume.
 */
const CREDENTIALS_CONFIG = {
  eyebrow: "Academic Foundation",
  watermark: "CREDENTIALS",
  titleMain: "Education &",
  titleAccent: "Certifications",
  education: [
    {
      id: "be",
      degree: "B.E. Computer Science and Engineering",
      institution: "SNS College of Engineering, Coimbatore",
      period: "Aug 2023 – Apr 2026",
      score: "CGPA: 8.27/10",
      featured: true,
    },
    {
      id: "diploma",
      degree: "Diploma in Computer Science and Engineering",
      institution: "Arulmigu Kalasalingam Polytechnic College, Srivilliputtur",
      period: "Jun 2020 – May 2023",
      score: "80%",
      featured: false,
    },
    {
      id: "hsc",
      degree: "HSC (12th) - (PCBZ)",
      institution: "G.S. Hindu Boys Higher Secondary School, Srivilliputhur",
      period: "Jun 2019 – Mar 2020",
      score: "51%",
      featured: false,
    },
    {
      id: "sslc",
      degree: "SSLC (10th)",
      institution: "G.S. Hindu Boys Higher Secondary School, Srivilliputhur",
      period: "Jun 2017 – Mar 2018",
      score: "68.2%",
      featured: false,
    },
  ],
  certifications: [
    {
      id: "react-cert",
      index: "01",
      title: "Frontend Developer (React)",
      issuer: "HackerRank",
      tag: "Verified Certification",
      angle: 22,
    },
    {
      id: "cloud-cert",
      index: "02",
      title: "Cloud Computing",
      issuer: "Prepinsta",
      tag: "Cloud Fundamentals",
      angle: 112,
    },
  ],
};

function CertSealCard({ cert, idx, scrollProgress, prefersReduced }) {
  const ref = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(30);

  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [7, -7]), {
    stiffness: 180,
    damping: 22,
  });
  const smoothSheenX = useSpring(sheenX, { stiffness: 120, damping: 24 });
  const smoothSheenY = useSpring(sheenY, { stiffness: 120, damping: 24 });
  const sheenBg = useMotionTemplate`radial-gradient(280px circle at ${smoothSheenX}% ${smoothSheenY}%, rgba(255, 236, 212, 0.16) 0%, transparent 70%)`;

  const cardShiftX = useTransform(
    scrollProgress,
    [0.04, 0.34 + idx * 0.05, 0.72, 0.98],
    [42, 0, 0, 26],
  );
  const cardOpacity = useTransform(
    scrollProgress,
    [0.04, 0.28 + idx * 0.05, 0.78, 0.98],
    [0.18, 1, 1, 0.28],
  );

  const handleMove = useCallback(
    (event) => {
      if (prefersReduced || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      rawX.set(px - 0.5);
      rawY.set(py - 0.5);
      sheenX.set(px * 100);
      sheenY.set(py * 100);
    },
    [prefersReduced, rawX, rawY, sheenX, sheenY],
  );

  const handleLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
    sheenX.set(50);
    sheenY.set(30);
  }, [rawX, rawY, sheenX, sheenY]);

  return (
    <motion.div
      className="cert-perspective"
      style={prefersReduced ? undefined : { x: cardShiftX, opacity: cardOpacity }}
    >
      <motion.article
        ref={ref}
        className="cert-card"
        style={
          prefersReduced
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        <span className="cert-card__offset" aria-hidden="true" />
        <div className="cert-card__surface">
          {/* Subtle rotating compass seal */}
          <svg
            className="cert-card__seal-ring"
            viewBox="0 0 180 180"
            fill="none"
            aria-hidden="true"
            style={{ transform: `rotate(${cert.angle}deg)` }}
          >
            <circle
              cx="90"
              cy="90"
              r="76"
              stroke="rgba(232, 204, 166, 0.14)"
              strokeWidth="0.8"
            />
            <circle
              cx="90"
              cy="90"
              r="60"
              stroke="rgba(232, 204, 166, 0.1)"
              strokeWidth="0.8"
              strokeDasharray="2 7"
            />
            <circle cx="90" cy="14" r="2.2" fill="#e4ad70" />
          </svg>

          <motion.div
            className="cert-card__sheen"
            style={{ background: sheenBg }}
            aria-hidden="true"
          />

          <div className="cert-card__top">
            <span className="cert-card__badge">
              <Award size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>{cert.tag}</span>
            </span>
            <span className="cert-card__index">{cert.index}</span>
          </div>

          <h3 className="cert-card__title">{cert.title}</h3>

          <div className="cert-card__footer">
            <span className="cert-card__issuer">{cert.issuer}</span>
            <span className="cert-card__diamond" aria-hidden="true" />
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

function EducationRow({ item, idx, scrollProgress, prefersReduced }) {
  const rowX = useTransform(
    scrollProgress,
    [0.02, 0.24 + idx * 0.04, 0.76, 0.98],
    [-36, 0, 0, -20],
  );
  const rowOpacity = useTransform(
    scrollProgress,
    [0.02, 0.22 + idx * 0.04, 0.8, 0.98],
    [0.18, 1, 1, 0.3],
  );

  return (
    <motion.div
      className={`edu-row ${item.featured ? "edu-row--featured" : ""}`}
      style={prefersReduced ? undefined : { x: rowX, opacity: rowOpacity }}
    >
      <div className="edu-row__main">
        <span className="edu-row__period">{item.period}</span>
        <h3 className="edu-row__degree">{item.degree}</h3>
        <p className="edu-row__institution">{item.institution}</p>
      </div>
      <span className="edu-row__score">{item.score}</span>
      <span className="edu-row__rule" aria-hidden="true" />
    </motion.div>
  );
}

function CredentialsSection() {
  const sectionRef = useRef(null);
  const eduRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const { scrollYProgress: railRaw } = useScroll({
    target: eduRef,
    offset: ["start 80%", "end 60%"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.3,
  });

  const smoothRail = useSpring(railRaw, {
    stiffness: 130,
    damping: 28,
    mass: 0.28,
  });

  const watermarkX = useTransform(smoothScroll, [0, 1], [-80, 80]);
  const titleLeftX = useTransform(smoothScroll, [0.02, 0.26, 0.72, 0.96], [-44, 0, 0, -28]);
  const titleRightX = useTransform(smoothScroll, [0.02, 0.26, 0.72, 0.96], [44, 0, 0, 28]);
  const titleOpacity = useTransform(smoothScroll, [0.02, 0.22, 0.78, 0.96], [0.16, 1, 1, 0.24]);
  const ruleScale = useTransform(smoothScroll, [0.04, 0.28, 0.72, 0.96], [0, 1, 1, 0]);

  return (
    <section
      id="credentials"
      ref={sectionRef}
      className="creds"
      aria-labelledby="creds-heading"
    >
      <div className="creds__ambient" aria-hidden="true">
        <div className="creds__glow creds__glow--left" />
        <div className="creds__glow creds__glow--right" />
        <motion.span
          className="creds__watermark"
          style={prefersReduced ? undefined : { x: watermarkX }}
        >
          {CREDENTIALS_CONFIG.watermark}
        </motion.span>
        <div className="creds__grain" />
      </div>

      <div className="creds__inner">
        <header className="creds__header">
          <div className="creds__eyebrow">
            <span className="creds__eyebrow-line" aria-hidden="true" />
            <span>{CREDENTIALS_CONFIG.eyebrow}</span>
            <span className="creds__eyebrow-line" aria-hidden="true" />
          </div>

          <h2 id="creds-heading" className="creds__headline">
            <motion.span
              className="creds__title-main"
              style={
                prefersReduced
                  ? undefined
                  : { x: titleLeftX, opacity: titleOpacity }
              }
            >
              {CREDENTIALS_CONFIG.titleMain}
            </motion.span>{" "}
            <motion.em
              className="creds__title-accent"
              style={
                prefersReduced
                  ? undefined
                  : { x: titleRightX, opacity: titleOpacity }
              }
            >
              {CREDENTIALS_CONFIG.titleAccent}
            </motion.em>
          </h2>

          <motion.span
            className="creds__rule"
            style={prefersReduced ? undefined : { scaleX: ruleScale }}
            aria-hidden="true"
          />
        </header>

        <div className="creds__spread">
          {/* Left: Education chronological ledger with scroll-drawn bronze rail */}
          <div ref={eduRef} className="creds__edu">
            <div className="creds__col-label">
              <GraduationCap size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>Education</span>
            </div>

            <div className="edu-list">
              <span className="edu-list__rail" aria-hidden="true">
                <motion.span
                  className="edu-list__rail-fill"
                  style={prefersReduced ? { scaleY: 1 } : { scaleY: smoothRail }}
                />
              </span>

              {CREDENTIALS_CONFIG.education.map((item, idx) => (
                <EducationRow
                  key={item.id}
                  item={item}
                  idx={idx}
                  scrollProgress={smoothScroll}
                  prefersReduced={prefersReduced}
                />
              ))}
            </div>
          </div>

          {/* Right: 3D dark-lacquer embossed certification seals */}
          <div className="creds__certs">
            <div className="creds__col-label">
              <Award size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>Certifications</span>
            </div>

            <div className="cert-stack">
              {CREDENTIALS_CONFIG.certifications.map((cert, idx) => (
                <CertSealCard
                  key={cert.id}
                  cert={cert}
                  idx={idx}
                  scrollProgress={smoothScroll}
                  prefersReduced={prefersReduced}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CredentialsSection;
