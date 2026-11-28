import { motion, useReducedMotion } from "framer-motion"
import { toolkit } from "../data/site"
import { Sparkle } from "./Icons"
import { SectionHead, ease } from "./ui"

const exploring = ["WebGPU", "Shaders", "Design systems", "Local-first AI", "Realtime 3D"]

export default function Toolkit() {
  const reduce = useReducedMotion()

  return (
    <section className="toolkit section" id="toolkit" aria-labelledby="toolkit-title">
      <div className="container">
        <SectionHead
          index="04"
          label="Toolkit"
          title={<span id="toolkit-title">Tools I <em>think with.</em></span>}
          note="Pick the right tool, then get out of its way"
        />

        <div className="toolkit-grid">
          {toolkit.map((group, index) => (
            <motion.div
              className="toolkit-card"
              key={group.title}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.75, delay: (index % 2) * 0.06, ease }}
            >
              <div className="toolkit-card-head">
                <span className="toolkit-index">{group.index}</span>
                <div>
                  <h3>{group.title}</h3>
                  <p>{group.note}</p>
                </div>
              </div>
              <ul className="toolkit-list">
                {group.items.map((item) => (
                  <li key={item}><span className="toolkit-dot" />{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="toolkit-foot">
          <div className="toolkit-foot-head">
            <Sparkle size={18} />
            <span className="label">Currently exploring</span>
          </div>
          <div className="toolkit-exploring">
            {exploring.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <p className="toolkit-note">
            Tools change every season. Taste, clarity and the ability to finish are the constants.
          </p>
        </div>
      </div>
    </section>
  )
}
