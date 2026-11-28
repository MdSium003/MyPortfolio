import { motion, useReducedMotion } from "framer-motion"
import { archive, experiments } from "../data/projects"
import { ArrowUpRight } from "./Icons"
import Poster from "./Poster"
import { ease } from "./ui"

function Media({ item }) {
  if (item.image) {
    return <img src={item.image} alt={item.imageAlt} loading="lazy" />
  }
  return <Poster variant={item.poster} />
}

export default function Experiments() {
  const reduce = useReducedMotion()

  return (
    <section className="experiments section" id="experiments" aria-labelledby="experiments-title">
      <div className="container">
        <div className="experiments-head">
          <div className="section-head-meta">
            <span className="label"><span className="label-index">02</span><span className="label-slash">/</span>Off the clock</span>
            <span className="section-note">Hackathons, jams &amp; curiosities</span>
          </div>
          <motion.h2
            className="section-title"
            id="experiments-title"
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1, ease }}
          >
            Built for the <em>hell of it.</em>
          </motion.h2>
          <p className="experiments-lede">
            Side quests that taught me more than any tutorial: pose detection alarms, 3D companions,
            microfinance for the unbanked and a game about dying on purpose.
          </p>
        </div>

        <div className="experiments-grid">
          {experiments.map((item, index) => (
            <motion.a
              key={item.title}
              className="experiment-card"
              href={item.href}
              target="_blank"
              rel="noreferrer"
              data-cursor="link"
              initial={reduce ? false : { opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.8, delay: (index % 2) * 0.08, ease }}
            >
              <div className="experiment-media">
                <Media item={item} />
                <span className="experiment-year">{item.year}</span>
                <span className="experiment-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
              </div>
              <div className="experiment-body">
                <span className="experiment-kicker">{item.kicker}</span>
                <h3 className="experiment-title">{item.title}</h3>
                <p className="experiment-desc">{item.description}</p>
                <div className="experiment-foot">
                  <div className="experiment-tags">
                    {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <span className="experiment-link">{item.linkLabel} <ArrowUpRight size={12} /></span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="experiments-archive">
          <span className="label">Also in the archive</span>
          <ul>
            {archive.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noreferrer">
                  {item.label}
                  <ArrowUpRight size={13} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
