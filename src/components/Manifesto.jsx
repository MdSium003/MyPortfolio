import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { Asterisk } from "./Icons"

const segments = [
  {
    text: "I’m Mohammad Sium — a CSE undergraduate at BUET and a full-stack engineer who cares about how things ",
  },
  { text: "feel,", em: true },
  {
    text: "not only how they work. I like the messy middle: turning a rough idea into a fast, expressive product with type that carries weight, motion that explains, and code that stays out of the way. Lately I’ve been building AI tools that run in the browser, civic platforms for Bangladesh, and small experiments that make people smile.",
  },
]

const stats = [
  { value: "20+", label: "Public repositories" },
  { value: "06", label: "Featured builds" },
  { value: "03", label: "Years building" },
  { value: "02", label: "Game engines" },
]

const words = segments.flatMap((segment) =>
  segment.text
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => ({ word, em: Boolean(segment.em) })),
)

function Word({ word, em, progress, range }) {
  const opacity = useTransform(progress, range, [0.12, 1])
  return (
    <motion.span className={`word ${em ? "word--em" : ""}`} style={{ opacity }}>
      {word}{" "}
    </motion.span>
  )
}

export default function Manifesto() {
  const textRef = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 0.85", "end 0.55"],
  })

  return (
    <section className="manifesto section" id="manifesto" aria-labelledby="manifesto-title">
      <div className="container">
        <div className="manifesto-head">
          <span className="label">
            <span className="label-index">00</span>
            <span className="label-slash">/</span>
            Point of view
          </span>
          <span className="label manifesto-head-note">Engineering with a designer’s eye</span>
        </div>

        <div className="manifesto-grid">
          <aside className="manifesto-aside">
            <h2 className="manifesto-title" id="manifesto-title">
              <Asterisk size={18} />
              About the practice
            </h2>
            <p className="manifesto-aside-text">
              I care about the space between design and engineering — where performance, motion and
              typography turn a product into something people remember.
            </p>
            <p className="manifesto-sign">
              — Sium, probably overthinking a border radius
            </p>
          </aside>

          <div className="manifesto-body">
            <p className="manifesto-text" ref={textRef}>
              {words.map((item, index) => {
                const start = (index / words.length) * 0.82
                const end = Math.min(1, start + 0.18)
                return (
                  <Word
                    key={`${item.word}-${index}`}
                    word={item.word}
                    em={item.em}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                )
              })}
            </p>

            <motion.div
              className="manifesto-stats"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {stats.map((stat) => (
                <div className="stat" key={stat.label}>
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
