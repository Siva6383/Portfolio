import { useCallback, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import { useSmoothScroll } from "./smoothScrollContext";
import "./ContactSection.css";

/**
 * Kishore S — Verified contact channels sourced directly from resume.
 */
const CONTACT_CONFIG = {
  eyebrow: "Get in Touch",
  titleMain: "Let's build something",
  titleAccent: "timeless.",
  subtitle:
    "Open to full-stack developer roles, internships, and collaborative web projects. Reach out directly or send a quick note.",
  email: "sivaharish638349@gmail.com",
  phone: "+91 6383499063",
  phoneHref: "tel:+916383499063",
  location: "Chennai, India",
  linkedin: "https://linkedin.com/in/kishore-s-siva",
  github: "https://github.com/Siva6383",
  // Paste your Formspree endpoint URL right here (e.g. "https://formspree.io/f/xxxxxxxx")
  formspreeEndpoint: "https://formspree.io/f/xnpvwqzj",
  footerWord: "KISHORE S",
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Work", href: "#work" },
    { label: "Contact", href: "#contact" },
  ],
};

function ContactSection() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const scrollTo = useSmoothScroll();

  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState("idle"); // "idle" | "submitting" | "success" | "error"
  const [errorMessage, setErrorMessage] = useState("");

  // Calibrated with "end end" so Contact settles to exact 100% crisp alignment at bottom of page
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.3,
  });

  const titleLeftX = useTransform(smoothScroll, [0, 0.58], [-44, 0]);
  const titleRightX = useTransform(smoothScroll, [0, 0.58], [44, 0]);
  const titleOpacity = useTransform(smoothScroll, [0, 0.48], [0.16, 1]);
  const leftColX = useTransform(smoothScroll, [0.08, 0.65], [-38, 0]);
  const leftColOpacity = useTransform(smoothScroll, [0.08, 0.58], [0.2, 1]);
  const rightColX = useTransform(smoothScroll, [0.08, 0.65], [38, 0]);
  const rightColOpacity = useTransform(smoothScroll, [0.08, 0.58], [0.2, 1]);
  const footerWordX = useTransform(smoothScroll, [0, 1], [-48, 0]);
  const edgeRuleScale = useTransform(smoothScroll, [0, 0.52], [0.18, 1]);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${CONTACT_CONFIG.email}`;
    }
  }, []);

  const handleChange = useCallback((event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    setStatus("idle");
    setErrorMessage("");
  }, []);

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault();
      if (honeypot) return;

      const endpoint = CONTACT_CONFIG.formspreeEndpoint.trim();
      if (!endpoint) {
        setStatus("error");
        setErrorMessage("Form endpoint is not configured yet.");
        return;
      }

      setStatus("submitting");
      setErrorMessage("");

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formState.name.trim(),
            email: formState.email.trim(),
            message: formState.message.trim(),
            _replyto: formState.email.trim(),
            _subject: `Portfolio Inquiry from ${formState.name.trim() || "Visitor"}`,
          }),
        });

        if (response.ok) {
          setStatus("success");
          setFormState({ name: "", email: "", message: "" });
          return;
        }

        const data = await response.json().catch(() => null);
        const apiError = data?.errors?.map((err) => err.message).join(" ");
        setStatus("error");
        setErrorMessage(
          apiError || "Could not send message. Please try again or email directly.",
        );
      } catch {
        setStatus("error");
        setErrorMessage(
          "Network error. Please check your connection or email directly.",
        );
      }
    },
    [formState, honeypot],
  );

  const handleFooterNav = useCallback(
    (event, href) => {
      event.preventDefault();
      if (href === "#home") {
        if (scrollTo) scrollTo(0, { duration: 1.4 });
        else window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const target = document.querySelector(href);
      if (!target) return;
      if (scrollTo) scrollTo(target, { duration: 1.35 });
      else target.scrollIntoView({ behavior: "smooth" });
    },
    [scrollTo],
  );

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="contact"
      aria-labelledby="contact-heading"
    >
      <motion.span
        className="contact__edge-line"
        style={prefersReduced ? undefined : { scaleX: edgeRuleScale }}
        aria-hidden="true"
      />

      <div className="contact__ambient" aria-hidden="true">
        <div className="contact__glow contact__glow--warm" />
        <div className="contact__glow contact__glow--rose" />
        <div className="contact__grain" />
      </div>

      <div className="contact__inner">
        <header className="contact__header">
          <div className="contact__eyebrow">
            <span className="contact__eyebrow-line" aria-hidden="true" />
            <span>{CONTACT_CONFIG.eyebrow}</span>
            <span className="contact__eyebrow-line" aria-hidden="true" />
          </div>

          <h2 id="contact-heading" className="contact__headline">
            <motion.span
              className="contact__title-main"
              style={
                prefersReduced
                  ? undefined
                  : { x: titleLeftX, opacity: titleOpacity }
              }
            >
              {CONTACT_CONFIG.titleMain}
            </motion.span>{" "}
            <motion.em
              className="contact__title-accent"
              style={
                prefersReduced
                  ? undefined
                  : { x: titleRightX, opacity: titleOpacity }
              }
            >
              {CONTACT_CONFIG.titleAccent}
            </motion.em>
          </h2>

          <p className="contact__subtitle">{CONTACT_CONFIG.subtitle}</p>
        </header>

        <div className="contact__spread">
          {/* Left: Direct contact channels */}
          <motion.div
            className="contact__channels"
            style={
              prefersReduced
                ? undefined
                : { x: leftColX, opacity: leftColOpacity }
            }
          >
            <div className="contact__row">
              <span className="contact__label">
                <Mail size={14} strokeWidth={1.8} aria-hidden="true" />
                <span>Email</span>
              </span>
              <div className="contact__value-row">
                <a
                  href={`mailto:${CONTACT_CONFIG.email}`}
                  className="contact__link"
                >
                  {CONTACT_CONFIG.email}
                </a>
                <button
                  type="button"
                  className="contact__copy-btn"
                  aria-label="Copy email address"
                  onClick={handleCopyEmail}
                >
                  {copied ? (
                    <>
                      <Check size={13} strokeWidth={2.2} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} strokeWidth={1.9} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="contact__row">
              <span className="contact__label">
                <Phone size={14} strokeWidth={1.8} aria-hidden="true" />
                <span>Phone</span>
              </span>
              <a href={CONTACT_CONFIG.phoneHref} className="contact__link">
                {CONTACT_CONFIG.phone}
              </a>
            </div>

            <div className="contact__row">
              <span className="contact__label">
                <MapPin size={14} strokeWidth={1.8} aria-hidden="true" />
                <span>Location</span>
              </span>
              <span className="contact__plain-value">{CONTACT_CONFIG.location}</span>
            </div>

            <div className="contact__socials">
              <a
                href={CONTACT_CONFIG.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact__social-pill"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="15"
                  height="15"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
                </svg>
                <span>LinkedIn</span>
                <ArrowUpRight size={14} strokeWidth={2} />
              </a>

              <a
                href={CONTACT_CONFIG.github}
                target="_blank"
                rel="noreferrer"
                className="contact__social-pill"
              >
                <SiGithub size={16} aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight size={14} strokeWidth={2} />
              </a>
            </div>
          </motion.div>

          {/* Right: Frosted ivory luxury inquiry form */}
          <motion.form
            className="contact__form"
            onSubmit={handleSubmit}
            style={
              prefersReduced
                ? undefined
                : { x: rightColX, opacity: rightColOpacity }
            }
          >
            <div className="contact__field">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                placeholder="Enter your name"
                value={formState.name}
                onChange={handleChange}
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                value={formState.email}
                onChange={handleChange}
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                required
                placeholder="Tell me about your role or project..."
                value={formState.message}
                onChange={handleChange}
              />
            </div>

            {/* Hidden Formspree spam honeypot */}
            <input
              type="text"
              name="_gotcha"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="contact__honeypot"
              aria-hidden="true"
            />

            <div className="contact__form-footer">
              <button
                type="submit"
                className="contact__submit"
                disabled={status === "submitting"}
              >
                {status === "submitting" ? (
                  <>
                    <span>Sending…</span>
                    <Loader2
                      className="contact__spinner"
                      size={14}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={14} strokeWidth={2} aria-hidden="true" />
                  </>
                )}
              </button>

              {status === "success" && (
                <span className="contact__sent-note" role="status">
                  <Check size={13} strokeWidth={2.3} aria-hidden="true" />
                  <span>Message sent! I&apos;ll get back to you soon.</span>
                </span>
              )}

              {status === "error" && (
                <span className="contact__error-note" role="alert">
                  {errorMessage}
                </span>
              )}
            </div>
          </motion.form>
        </div>
      </div>

      {/* Grand minimal luxury footer */}
      <footer className="footer">
        <div className="footer__word-wrap" aria-hidden="true">
          <motion.span
            className="footer__word"
            style={prefersReduced ? undefined : { x: footerWordX }}
          >
            {CONTACT_CONFIG.footerWord}
          </motion.span>
        </div>

        <div className="footer__bar">
          <span className="footer__copy">
            © 2026 Kishore S · {CONTACT_CONFIG.location}
          </span>

          <nav className="footer__links" aria-label="Footer navigation">
            {CONTACT_CONFIG.navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => handleFooterNav(event, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="footer__top-btn"
            onClick={(event) => handleFooterNav(event, "#home")}
          >
            <span>Back to top</span>
            <ArrowUp size={13} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </footer>
    </section>
  );
}

export default ContactSection;
