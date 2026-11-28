import { useRef } from "react"
import { motion, useReducedMotion, useSpring } from "framer-motion"

const ease = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 28, className = "" }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

export function Magnetic({ children, strength = 0.25, className = "" }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const x = useSpring(0, { stiffness: 220, damping: 18, mass: 0.35 })
  const y = useSpring(0, { stiffness: 220, damping: 18, mass: 0.35 })

  const handleMove = (event) => {
    if (reduce || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      {children}
    </motion.div>
  )
}

export function SectionHead({ index, label, title, note }) {
  return (
    <header className="section-head">
      <div className="section-head-meta">
        <span className="label">
          <span className="label-index">{index}</span>
          <span className="label-slash">/</span>
          {label}
        </span>
        {note ? <span className="section-note">{note}</span> : null}
      </div>
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 1, ease }}
      >
        {title}
      </motion.h2>
    </header>
  )
}

export { ease }
