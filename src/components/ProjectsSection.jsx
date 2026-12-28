import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { SiGithub } from "react-icons/si";
import plantDiseaseImg from "../assets/plant-disease.svg";
import priceComparisonImg from "../assets/price-comparison.svg";
import "./ProjectsSection.css";

/**
 * Kishore S — Real projects sourced directly from resume.
 * Add exact repo/deployed URLs to liveUrl and githubUrl whenever ready.
 */
const PROJECTS_CONFIG = {
  eyebrow: "Selected Works",
  watermark: "PROJECTS",
  titleMain: "Featured",
  titleAccent: "Projects",
  subtitle:
    "Real-world full-stack applications crafted with React.js, Node.js, Express.js, MySQL, MongoDB, and REST APIs.",
  categories: [
    { id: "all", label: "All" },
    { id: "fullstack", label: "Full-Stack" },
    { id: "ai", label: "AI & Web" },
  ],
  items: [
    {
      id: "price-comparison",
      index: "01",
      year: "2025",
      category: "fullstack",
      kind: "Full-Stack · Vercel",
      role: "Full-Stack Developer",
      title: "Price Comparison System",
      summary:
        "Engineered a full-stack web application with a React.js interface that compares product prices across listings through Express.js REST APIs, backed by MySQL and MongoDB.",
      overview:
        "A full-stack product price comparison platform built to help shoppers evaluate pricing across stores in one calm, unified interface. Combines a responsive React.js frontend with Node.js and Express.js REST services supported by both MySQL and MongoDB data stores, deployed on Vercel.",
      highlights: [
        "React.js interface comparing product prices side-by-side via REST APIs",
        "Dual MySQL & MongoDB data stores supporting backend services",
        "Deployed production build on Vercel for fast global delivery",
      ],
      stack: ["React.js", "Node.js", "Express.js", "MySQL", "MongoDB", "REST APIs"],
      deployment: "Vercel",
      liveUrl: "",
      githubUrl: "https://github.com/Siva6383",
      mockup: "price",
    },
    {
      id: "plant-disease",
      index: "02",
      year: "2024",
      category: "ai",
      kind: "AI & Full-Stack · Web App",
      role: "Full-Stack Developer",
      title: "Plant Leaf Disease Detection",
      summary:
        "Created a React.js web application that identifies plant leaf diseases through AI-powered REST API integration, paired with a Node.js/Express.js backend and MongoDB.",
      overview:
        "An AI-assisted agricultural web application designed to detect plant leaf diseases quickly through an intuitive React.js workflow. Integrates an AI-powered REST API with a Node.js and Express.js backend backed by MongoDB, with the frontend launched cleanly on GitHub Pages.",
      highlights: [
        "Identifies plant leaf diseases through AI-powered REST API integration",
        "Node.js & Express.js backend services with MongoDB persistence",
        "Responsive React.js frontend launched cleanly on GitHub Pages",
      ],
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "AI REST API"],
      deployment: "GitHub Pages",
      liveUrl: "",
      githubUrl: "https://github.com/Siva6383",
      mockup: "leaf",
    },
  ],
};

const EASE_EXPO = [0.16, 1, 0.3, 1];

/* Transparent-background bespoke vector illustration for Price Comparison System */
function PriceComparisonMockup({ compact = false }) {
  return (
    <div className={`ui-stage ui-stage--transparent ${compact ? "ui-stage--compact" : ""}`}>
      <img
        src={priceComparisonImg}
        alt="Price Comparison System illustration comparing Store A and Store B best deal"
        className="ui-transparent-art"
        draggable="false"
      />
    </div>
  );
}

/* Transparent-background bespoke illustration for Plant Leaf Disease Detection */
function LeafDetectionMockup({ compact = false }) {
  return (
    <div className={`ui-stage ui-stage--transparent ${compact ? "ui-stage--compact" : ""}`}>
      <img
        src={plantDiseaseImg}
        alt="Plant Leaf Disease Detection AI leaf scan and confidence diagnostic illustration"
        className="ui-transparent-art"
        draggable="false"
      />
    </div>
  );
}

function ProjectMockup({ type, compact = false }) {
  if (type === "leaf") return <LeafDetectionMockup compact={compact} />;
  return <PriceComparisonMockup compact={compact} />;
}

function ProjectRow({ project, isReverse, onOpen, prefersReduced }) {
  const rowRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.3,
  });

  const frameScale = useTransform(smooth, [0, 0.32, 0.7, 1], [0.95, 1, 1, 0.96]);
  const frameY = useTransform(smooth, [0, 1], [26, -24]);
  const rowOpacity = useTransform(smooth, [0.02, 0.22, 0.78, 0.98], [0.22, 1, 1, 0.34]);
  const infoX = useTransform(
    smooth,
    [0.02, 0.28, 0.72, 0.98],
    [isReverse ? -34 : 34, 0, 0, isReverse ? -20 : 20],
  );

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpen(project);
    }
  };

  return (
    <motion.article
      ref={rowRef}
      layout={!prefersReduced}
      className={`project-row ${isReverse ? "project-row--reverse" : ""}`}
      style={prefersReduced ? undefined : { opacity: rowOpacity }}
    >
      {/* Interactive bespoke studio UI plinth */}
      <motion.div
        className="project-row__media"
        role="button"
        tabIndex={0}
        aria-label={`Open details for ${project.title}`}
        style={prefersReduced ? undefined : { scale: frameScale, y: frameY }}
        onClick={() => onOpen(project)}
        onKeyDown={handleKeyDown}
      >
        <div className="project-row__frame project-row__frame--transparent">
          <ProjectMockup type={project.mockup} />
          <span className="project-row__hover-pill" aria-hidden="true">
            <span>View Case</span>
            <ArrowUpRight size={14} strokeWidth={2.2} />
          </span>
        </div>
      </motion.div>

      {/* Editorial project narrative */}
      <motion.div
        className="project-row__info"
        style={prefersReduced ? undefined : { x: infoX }}
      >
        <div className="project-row__meta-head">
          <span className="project-row__index">{project.index}</span>
          <span className="project-row__kind">{project.kind}</span>
        </div>

        <h3 className="project-row__title">{project.title}</h3>
        <p className="project-row__summary">{project.summary}</p>

        <ul className="project-row__stack" aria-label={`${project.title} technologies`}>
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="project-row__actions">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="project-row__btn-primary"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="project-row__btn-icon" size={15} strokeWidth={2.1} />
            </a>
          ) : (
            <button
              type="button"
              className="project-row__btn-primary"
              onClick={() => onOpen(project)}
            >
              <span>View Details</span>
              <ArrowUpRight className="project-row__btn-icon" size={15} strokeWidth={2.1} />
            </button>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="project-row__link-code"
          >
            <SiGithub size={15} aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
      </motion.div>
    </motion.article>
  );
}

function ProjectModal({ project, onClose, prefersReduced }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      onClick={onClose}
    >
      <motion.div
        className="project-modal"
        initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: 0.42, ease: EASE_EXPO }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="project-modal__close"
          aria-label="Close project preview"
          onClick={onClose}
        >
          <X size={18} strokeWidth={1.9} />
        </button>

        <div className="project-modal__media project-modal__media--transparent">
          <ProjectMockup type={project.mockup} compact />
        </div>

        <div className="project-modal__body">
          <div className="project-modal__meta">
            <span>{project.index} / {project.year}</span>
            <span>{project.kind}</span>
            <span>Deployed on {project.deployment}</span>
          </div>

          <h3 id="project-modal-title" className="project-modal__title">
            {project.title}
          </h3>
          <p className="project-modal__overview">{project.overview}</p>

          <ul className="project-modal__highlights">
            {project.highlights.map((item) => (
              <li key={item}>
                <span className="project-modal__bullet" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="project-modal__footer">
            <ul className="project-modal__stack">
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="project-row__link-code"
            >
              <SiGithub size={15} aria-hidden="true" />
              <span>View GitHub</span>
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectsSection() {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const prefersReduced = useReducedMotion();

  const visibleProjects =
    activeCategory === "all"
      ? PROJECTS_CONFIG.items
      : PROJECTS_CONFIG.items.filter((item) => item.category === activeCategory);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothHeader = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.3,
  });

  const watermarkX = useTransform(smoothHeader, [0, 1], [-80, 80]);
  const edgeRuleScale = useTransform(smoothHeader, [0, 0.24], [0.18, 1]);
  const titleLeftX = useTransform(smoothHeader, [0, 0.22], [-44, 0]);
  const titleRightX = useTransform(smoothHeader, [0, 0.22], [44, 0]);
  const titleOpacity = useTransform(smoothHeader, [0, 0.18], [0.18, 1]);
  const ruleScale = useTransform(smoothHeader, [0.04, 0.24], [0, 1]);

  const handleClose = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="projects"
      aria-labelledby="projects-heading"
    >
      <motion.span
        className="projects__edge-line"
        style={prefersReduced ? undefined : { scaleX: edgeRuleScale }}
        aria-hidden="true"
      />

      <div className="projects__ambient" aria-hidden="true">
        <div className="projects__glow projects__glow--one" />
        <div className="projects__glow projects__glow--two" />
        <motion.span
          className="projects__watermark"
          style={prefersReduced ? undefined : { x: watermarkX }}
        >
          {PROJECTS_CONFIG.watermark}
        </motion.span>
        <div className="projects__grain" />
      </div>

      <div className="projects__inner">
        <header className="projects__header">
          <div className="projects__eyebrow">
            <span className="projects__eyebrow-line" aria-hidden="true" />
            <span>{PROJECTS_CONFIG.eyebrow}</span>
            <span className="projects__eyebrow-line" aria-hidden="true" />
          </div>

          <h2 id="projects-heading" className="projects__headline">
            <motion.span
              className="projects__title-main"
              style={
                prefersReduced
                  ? undefined
                  : { x: titleLeftX, opacity: titleOpacity }
              }
            >
              {PROJECTS_CONFIG.titleMain}
            </motion.span>{" "}
            <motion.em
              className="projects__title-accent"
              style={
                prefersReduced
                  ? undefined
                  : { x: titleRightX, opacity: titleOpacity }
              }
            >
              {PROJECTS_CONFIG.titleAccent}
            </motion.em>
          </h2>

          <p className="projects__subtitle">{PROJECTS_CONFIG.subtitle}</p>

          <motion.span
            className="projects__rule"
            style={prefersReduced ? undefined : { scaleX: ruleScale }}
            aria-hidden="true"
          />

          <div
            className="projects__tabs"
            role="tablist"
            aria-label="Filter projects"
          >
            {PROJECTS_CONFIG.categories.map((cat) => {
              const isActive = cat.id === activeCategory;
              const count =
                cat.id === "all"
                  ? PROJECTS_CONFIG.items.length
                  : PROJECTS_CONFIG.items.filter((i) => i.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`projects__tab ${
                    isActive ? "projects__tab--active" : ""
                  }`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <span>{cat.label}</span>
                  <sup className="projects__tab-count">
                    {String(count).padStart(2, "0")}
                  </sup>
                  {isActive && (
                    <motion.span
                      layoutId="projectsActiveTab"
                      className="projects__tab-line"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 360, damping: 32 }
                      }
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </header>

        <div className="projects__list">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <ProjectRow
                key={project.id}
                project={project}
                isReverse={idx % 2 === 1}
                onOpen={setSelectedProject}
                prefersReduced={prefersReduced}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={handleClose}
            prefersReduced={prefersReduced}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

export default ProjectsSection;
