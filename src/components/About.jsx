import { motion, useReducedMotion } from "framer-motion"
import portrait from "../assets/portrait-square.webp"
import { education, EMAIL } from "../data/site"
import { ArrowUpRight, Asterisk } from "./Icons"
import { SectionHead, ease } from "./ui"

const beliefs = [
  { index: "01", text: "Taste is a technical skill. It can be practised." },
  { index: "02", text: "Motion should explain something, not decorate it." },
  { index: "03", text: "Ship the small thing. Then make the details sing." },
]

const now = [
  "Building AgamiOps — AI business planning for founders",
  "CSE undergraduate at BUET, Dhaka",
  "Exploring realtime 3D, local-first AI and browser-native tooling",
  "Open to internships and select freelance work",
]

export default function About() {
  const reduce = useReducedMotion()

  return (
    <section className="about section" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHead
          index="03"
          label="About"
          title={<span id="about-title">The person <em>behind it.</em></span>}
          note="Dhaka, Bangladesh"
        />

        <div className="about-grid">
          <motion.div
            className="about-visual"
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.9, ease }}
          >
            <div className="about-frame">
              <img src={portrait} alt="Mohammad Sium smiling outdoors" loading="lazy" />
              <span className="about-frame-label label">Dhaka · 2025</span>
            </div>
            <div className="about-note">
              <Asterisk size={16} />
              <p>“Make it work. Then make it feel inevitable.”</p>
            </div>
          </motion.div>

          <div className="about-copy">
            <motion.p
              className="about-lede"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.8, ease }}
            >
              I started programming during my HSC years — small C programs, game experiments and a
              lot of trial and error. That curiosity carried me to BUET’s CSE department, where I’ve
              spent the last few years building full-stack products, competing in hackathons and
              learning that the best software feels obvious in hindsight.
            </motion.p>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.8, delay: 0.08, ease }}
            >
              I’m most at home where product thinking, interface design and engineering overlap.
              I like working close to the metal — ONNX in the browser, Web Workers, PostgreSQL
              schemas — and just as close to the pixels: type, spacing, rhythm, motion.
            </motion.p>

            <div className="about-beliefs">
              {beliefs.map((belief) => (
                <div className="about-belief" key={belief.index}>
                  <span className="about-belief-index">{belief.index}</span>
                  <p>{belief.text}</p>
                </div>
              ))}
            </div>

            <div className="about-now">
              <span className="label">Right now</span>
              <ul>
                {now.map((item) => (
                  <li key={item}><span className="about-now-dot" />{item}</li>
                ))}
              </ul>
            </div>

            <a className="text-link about-link" href={`mailto:${EMAIL}`}>
              Say hello <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="education">
          <div className="education-head">
            <span className="label">Education</span>
            <span className="section-note">Formal training, informal obsession</span>
          </div>
          <div className="education-list">
            {education.map((item, index) => (
              <motion.div
                className="education-row"
                key={item.title}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.7, delay: index * 0.05, ease }}
              >
                <span className="education-period">{item.period}</span>
                <div className="education-main">
                  <h3>{item.title}</h3>
                  <p>{item.place}</p>
                </div>
                <p className="education-detail">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
