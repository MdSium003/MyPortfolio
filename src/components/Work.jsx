import { useEffect, useState } from "react"
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion"
import { projects } from "../data/projects"
import { ArrowUpRight, GitHub } from "./Icons"
import Poster from "./Poster"
import { SectionHead, ease } from "./ui"

function ProjectVisual({ project, className = "" }) {
  if (project.image) {
    return <img className={className} src={project.image} alt={project.imageAlt} loading="lazy" />
  }
  return <Poster variant={project.poster} className={className} />
}

function HoverPreview({ project, x, y }) {
  return (
    <motion.div
      className="work-preview"
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0.88, rotate: -3 }}
      animate={{ opacity: 1, scale: 1, rotate: -1.5 }}
      exit={{ opacity: 0, scale: 0.9, rotate: -3 }}
      transition={{ duration: 0.35, ease }}
      aria-hidden="true"
    >
      <div className="work-preview-media" style={{ background: project.accent }}>
        <ProjectVisual project={project} />
      </div>
      <div className="work-preview-foot">
        <span>{project.subtitle}</span>
        <span className="work-preview-open">View project <ArrowUpRight size={12} /></span>
      </div>
    </motion.div>
  )
}

export default function Work({ onOpen }) {
  const [hovered, setHovered] = useState(null)
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 28, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 220, damping: 28, mass: 0.5 })

  useEffect(() => {
    document.body.classList.toggle("is-previewing", Boolean(hovered))
    return () => document.body.classList.remove("is-previewing")
  }, [hovered])

  const handleMove = (event) => {
    const width = 340
    const height = 300
    const pad = 24
    let nextX = event.clientX + 32
    let nextY = event.clientY - height / 2
    if (nextX + width > window.innerWidth - pad) nextX = event.clientX - width - 32
    nextY = Math.max(pad, Math.min(nextY, window.innerHeight - height - pad))
    x.set(nextX)
    y.set(nextY)
  }

  return (
    <section className="work section" id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionHead
          index="01"
          label="Selected work"
          title={
            <span id="work-title">
              Things I’ve <em>shipped.</em>
            </span>
          }
          note="Six builds, 2025 — now"
        />

        <div className="work-list">
          <div className="work-list-head label" aria-hidden="true">
            <span className="work-head-project">Project</span>
            <span className="work-head-meta">Discipline / Year</span>
          </div>

          {projects.map((project, index) => (
            <motion.button
              key={project.slug}
              type="button"
              className="work-row"
              onClick={() => onOpen(project)}
              onMouseEnter={() => setHovered(project)}
              onMouseLeave={() => setHovered(null)}
              onMouseMove={handleMove}
              data-cursor="view"
              initial={reduce ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.7, delay: index * 0.035, ease }}
              aria-label={`Open ${project.title} case study`}
            >
              <span className="work-index">{project.index}</span>
              <span className="work-main">
                <span className="work-title">{project.title}</span>
                <span className="work-subtitle">
                  {project.subtitle}
                  {project.native ? <span className="work-native">{project.native}</span> : null}
                </span>
              </span>
              <span className="work-thumb" aria-hidden="true">
                <ProjectVisual project={project} />
              </span>
              <span className="work-meta">
                <span className="work-type">{project.type}</span>
                <span className="work-year">{project.year}</span>
              </span>
              <span className="work-arrow" aria-hidden="true">
                <ArrowUpRight size={18} />
              </span>
            </motion.button>
          ))}
        </div>

        <div className="work-foot">
          <p className="work-foot-note">
            Older experiments, class projects and things built at 3 a.m. live on GitHub.
          </p>
          <a className="text-link" href="https://github.com/MdSium003" target="_blank" rel="noreferrer">
            <GitHub size={16} />
            Browse the repository collection
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      <AnimatePresence>
        {hovered ? <HoverPreview key={hovered.slug} project={hovered} x={sx} y={sy} /> : null}
      </AnimatePresence>
    </section>
  )
}
