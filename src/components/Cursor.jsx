import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState("default")
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 600, damping: 45, mass: 0.35 })
  const sy = useSpring(y, { stiffness: 600, damping: 45, mass: 0.35 })

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches
    if (!fine) return undefined

    setEnabled(true)
    document.body.classList.add("custom-cursor")

    const onMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }

    const onOver = (event) => {
      const target = event.target
      if (!(target instanceof Element)) return
      if (target.closest("[data-cursor='view']")) setMode("view")
      else if (target.closest("a, button, [data-cursor='link']")) setMode("link")
      else setMode("default")
    }

    window.addEventListener("mousemove", onMove, { passive: true })
    window.addEventListener("mouseover", onOver, { passive: true })

    return () => {
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseover", onOver)
      document.body.classList.remove("custom-cursor")
    }
  }, [x, y])

  if (!enabled) return null

  return (
    <motion.div className={`cursor cursor--${mode}`} style={{ x: sx, y: sy }} aria-hidden="true">
      <div className="cursor-halo">
        <motion.span
          className="cursor-ring"
          animate={{
            scale: mode === "view" ? 1.9 : mode === "link" ? 1.35 : 1,
            opacity: mode === "view" ? 0 : 1,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
        />
        <motion.span
          className="cursor-view"
          animate={{ scale: mode === "view" ? 1 : 0.6, opacity: mode === "view" ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
        >
          Open
        </motion.span>
      </div>
      <motion.span
        className="cursor-dot"
        animate={{ scale: mode === "view" ? 0 : 1 }}
      />
    </motion.div>
  )
}
