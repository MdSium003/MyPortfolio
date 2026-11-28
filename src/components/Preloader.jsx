import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0)
  const reduce = useReducedMotion()
  const completed = useRef(false)

  useEffect(() => {
    let raf
    let start = 0
    const duration = reduce ? 400 : 1500

    const tick = (now) => {
      if (!start) start = now
      const progress = Math.min(1, (now - start) / duration)
      setCount(Math.round(progress * 100))
      if (progress < 1) {
        raf = requestAnimationFrame(tick)
      } else if (!completed.current) {
        completed.current = true
        window.setTimeout(onComplete, reduce ? 60 : 220)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onComplete, reduce])

  return (
    <motion.div
      className="preloader"
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: reduce ? 0 : 0.85, ease: [0.76, 0, 0.24, 1] }}
      aria-hidden="true"
    >
      <div className="preloader-top">
        <span>Mohammad Sium</span>
        <span>Portfolio — 2026</span>
      </div>

      <div className="preloader-center">
        <motion.span
          className="preloader-mark"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          S<span className="preloader-dot">.</span>
        </motion.span>
        <motion.span
          className="preloader-role"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.8 }}
        >
          Software · Interface · Motion
        </motion.span>
      </div>

      <div className="preloader-bottom">
        <span className="preloader-note">Loading the good stuff</span>
        <span className="preloader-count">{String(count).padStart(3, "0")}</span>
      </div>

      <motion.div
        className="preloader-bar"
        style={{ transformOrigin: "left" }}
        animate={{ scaleX: count / 100 }}
        transition={{ ease: "linear", duration: 0.1 }}
      />
    </motion.div>
  )
}
