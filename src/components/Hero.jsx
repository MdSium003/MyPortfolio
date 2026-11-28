import { useRef } from "react"
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"
import portrait from "../assets/portrait.webp"
import { ArrowDown, ArrowUpRight, Sparkle } from "./Icons"
import { Magnetic } from "./ui"

const ease = [0.16, 1, 0.3, 1]

const lines = ["Software,", "with a", "pulse."]

export default function Hero({ ready }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const imageY = useTransform(scrollYProgress, [0, 1], ["-2%", "6%"])
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"])
  const heroFade = useTransform(scrollYProgress, [0, 0.9], [1, 0.25])

  const rotateX = useSpring(0, { stiffness: 160, damping: 20 })
  const rotateY = useSpring(0, { stiffness: 160, damping: 20 })

  const handleTilt = (event) => {
    if (reduce) return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    rotateY.set(px * 4.5)
    rotateX.set(py * -4.5)
  }

  const resetTilt = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <section className="hero" id="top" ref={ref} aria-labelledby="hero-title">
      <motion.div className="container hero-container" style={{ opacity: heroFade }}>
        <motion.div
          className="hero-meta"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="label">Portfolio — 2026</span>
          <span className="label hero-meta-mid">Full-stack engineer &amp; interface designer</span>
        </motion.div>

        <div className="hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title" id="hero-title" aria-label="Software, with a pulse.">
              {lines.map((line, index) => (
                <span className={`hero-line ${index === 2 ? "hero-line--accent" : ""}`} key={line}>
                  <motion.span
                    className="hero-line-inner"
                    initial={{ y: "110%" }}
                    animate={ready ? { y: "0%" } : { y: "110%" }}
                    transition={{ duration: 1.15, delay: 0.25 + index * 0.1, ease }}
                  >
                    {line === "pulse." ? <em>pulse.</em> : line}
                    {line === "pulse." ? (
                      <motion.span
                        className="hero-spark"
                        aria-hidden="true"
                        animate={reduce ? {} : { rotate: 360 }}
                        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                      >
                        <Sparkle size={34} />
                      </motion.span>
                    ) : null}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div
              className="hero-intro"
              initial={{ opacity: 0, y: 24 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.62, ease }}
            >
              <p className="hero-lede">
                I’m <strong>Mohammad Sium</strong> — a full-stack engineer and interface designer from Dhaka.
                I build fast, characterful products: anonymous voice platforms, civic tools and AI that runs
                right in the browser.
              </p>

              <div className="hero-actions">
                <Magnetic>
                  <a href="#work" className="btn btn--primary" data-cursor="link">
                    <span>Selected work</span>
                    <span className="btn-icon"><ArrowDown size={16} /></span>
                  </a>
                </Magnetic>
                <Magnetic>
                  <a href={`${import.meta.env.BASE_URL}Mohammad-Sium-CV.pdf`} className="btn btn--text" download>
                    Download CV
                    <ArrowUpRight size={15} />
                  </a>
                </Magnetic>
              </div>

              <div className="hero-availability">
                <span className="availability-dot" />
                <span>Available for internships &amp; freelance</span>
              </div>
            </motion.div>
          </div>

          <div className="hero-visual">
            <motion.figure
              className="hero-portrait"
              initial={{ opacity: 0, y: 26 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.5, ease }}
            >
              <motion.div
                className="portrait-card"
                onMouseMove={handleTilt}
                onMouseLeave={resetTilt}
                style={{ rotateX, rotateY, transformPerspective: 1100 }}
                initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                animate={ready ? { clipPath: "inset(0% 0% 0% 0%)" } : {}}
                transition={{ duration: 1.2, delay: 0.4, ease }}
              >
                <div className="portrait-media">
                  <motion.img
                    src={portrait}
                    alt="Portrait of Mohammad Sium"
                    style={{ y: imageY }}
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
              </motion.div>

              <figcaption className="portrait-meta">
                <div className="portrait-meta-top">
                  <span className="portrait-name">Mohammad Sium</span>
                  <span className="portrait-note">Portrait / 01</span>
                </div>
                <a className="portrait-status" href="#contact">
                  <span className="availability-dot" />
                  <span>Open to good work</span>
                  <ArrowUpRight size={14} />
                </a>
              </figcaption>
            </motion.figure>

            <motion.div className="hero-glow" style={{ y: glowY }} aria-hidden="true" />
          </div>
        </div>

        <motion.div
          className="hero-foot"
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9, ease }}
        >
          <a className="hero-scroll" href="#manifesto">
            <span className="hero-scroll-track" aria-hidden="true"><span className="hero-scroll-dot" /></span>
            <span>Scroll to explore</span>
          </a>
          <p className="hero-foot-note"><span>Currently</span> CSE @ BUET</p>
          <p className="hero-foot-note"><span>Building</span> AgamiOps · COLOR-PANEL AI</p>
          <p className="hero-foot-note hero-foot-note--last"><span>Focus</span> Interfaces, AI, motion</p>
        </motion.div>
      </motion.div>
    </section>
  )
}
