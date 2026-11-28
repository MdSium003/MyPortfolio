import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { projects } from "../data/projects"
import useLockBody from "../hooks/useLockBody"
import { ArrowUpRight, Close, GitHub } from "./Icons"
import Poster from "./Poster"
import { ease } from "./ui"

function Visual({ project }) {
  if (project.image) {
    return <img src={project.image} alt={project.imageAlt} />
  }
  return <Poster variant={project.poster} />
}

export default function ProjectModal({ project, onClose, onNext }) {
  const panelRef = useRef(null)
  const scrollRef = useRef(null)
  const closeRef = useRef(null)

  useLockBody(true)

  useEffect(() => {
    const previous = document.activeElement
    const main = document.getElementById("main")
    const nav = document.querySelector(".nav")
    main?.setAttribute("inert", "")
    nav?.setAttribute("inert", "")
    closeRef.current?.focus()

    const onKey = (event) => {
      if (event.key === "Escape") {
        onClose()
        return
      }
      if (event.key !== "Tab" || !panelRef.current) return

      const focusables = Array.from(
        panelRef.current.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      ).filter((element) => element.offsetParent !== null)
      if (!focusables.length) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener("keydown", onKey)

    return () => {
      window.removeEventListener("keydown", onKey)
      main?.removeAttribute("inert")
      nav?.removeAttribute("inert")
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [onClose])

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }, [project.slug])

  const currentIndex = projects.findIndex((item) => item.slug === project.slug)
  const next = projects[(currentIndex + 1) % projects.length]

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onClick={onClose}
    >
      <motion.article
        ref={panelRef}
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.55, ease }}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="modal-bar">
          <span className="modal-bar-index">
            {project.index} <span className="label-slash">/</span> {project.year}
          </span>
          <span className="modal-bar-title">{project.title}</span>
          <button ref={closeRef} type="button" className="modal-close" onClick={onClose}>
            <span>Close</span>
            <Close size={18} />
          </button>
        </header>

        <div className="modal-scroll" ref={scrollRef}>
          <div className="modal-hero">
            <div className="modal-copy">
              <span className="label">{project.type}</span>
              <h2 id="project-modal-title" className="modal-title">
                {project.title}
                {project.native ? <span className="modal-native">{project.native}</span> : null}
              </h2>
              <p className="modal-tagline">{project.tagline}</p>
              <p className="modal-summary">{project.summary}</p>
              <div className="modal-links">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    className={`btn ${link.kind === "live" ? "btn--primary" : "btn--outline"}`}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.kind === "code" ? <GitHub size={15} /> : null}
                    {link.label}
                    <ArrowUpRight size={15} />
                  </a>
                ))}
              </div>
            </div>

            <div className="modal-visual" style={{ background: project.accent }}>
              <div className="modal-visual-frame">
                <Visual project={project} />
              </div>
              <span className="modal-visual-caption">
                {project.title} — {project.year}
              </span>
            </div>
          </div>

          <div className="modal-body">
            <div className="modal-body-main">
              <span className="label">What I built</span>
              <ul className="modal-bullets">
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
            <aside className="modal-facts">
              <div className="modal-fact">
                <span className="label">Year</span>
                <p>{project.year}</p>
              </div>
              <div className="modal-fact">
                <span className="label">Role</span>
                <p>{project.role}</p>
              </div>
              <div className="modal-fact">
                <span className="label">Stack</span>
                <p>{project.stack.join(" · ")}</p>
              </div>
            </aside>
          </div>

          <div className="modal-next">
            <span className="label">Next project</span>
            <button type="button" className="modal-next-button" onClick={onNext}>
              <span>{next.title}</span>
              <span className="modal-next-arrow"><ArrowUpRight size={20} /></span>
            </button>
          </div>
        </div>
      </motion.article>
    </motion.div>
  )
}
