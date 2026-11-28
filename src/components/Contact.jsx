import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import useDhakaTime from "../hooks/useDhakaTime"
import { EMAIL, LOCATION, socials } from "../data/site"
import { ArrowUpRight, Check, Copy, socialIcons } from "./Icons"
import { Magnetic } from "./ui"

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const time = useDhakaTime()
  const reduce = useReducedMotion()

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section className="contact section" id="contact" aria-labelledby="contact-title">
      <div className="contact-glow" aria-hidden="true" />
      <div className="container contact-inner">
        <div className="contact-head">
          <span className="label"><span className="label-index">05</span><span className="label-slash">/</span>Contact</span>
          <span className="contact-availability">
            <span className="availability-dot" />
            Available for internships &amp; freelance
          </span>
        </div>

        <motion.h2
          className="contact-title"
          id="contact-title"
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          Let’s make
          <br />
          something <em>worth</em>
          <br />
          <span className="contact-title-line">sharing.</span>
        </motion.h2>

        <div className="contact-grid">
          <div className="contact-primary">
            <p className="contact-pitch">
              Have a product that needs building, a rough idea that needs shaping, or a team that
              needs an extra pair of hands? My inbox is open.
            </p>
            <div className="contact-email-row">
              <a href={`mailto:${EMAIL}`} className="contact-email" data-cursor="link">{EMAIL}</a>
              <button type="button" className="copy-button" onClick={copyEmail} aria-label="Copy email address">
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <div className="contact-ctas">
              <Magnetic>
                <a className="btn btn--light" href={`mailto:${EMAIL}`}>
                  Start a conversation
                  <ArrowUpRight size={16} />
                </a>
              </Magnetic>
              <a className="btn btn--ghost-light" href={`${import.meta.env.BASE_URL}Mohammad-Sium-CV.pdf`} download>
                Download CV
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <div className="contact-side">
            <div className="contact-block">
              <span className="label">Elsewhere</span>
              <ul className="contact-socials">
                {socials.map((social) => {
                  const Icon = socialIcons[social.label]
                  return (
                    <li key={social.label}>
                      <a href={social.href} target="_blank" rel="noreferrer">
                        <span className="contact-social-icon"><Icon size={16} /></span>
                        <span className="contact-social-name">{social.label}</span>
                        <span className="contact-social-handle">{social.handle}</span>
                        <ArrowUpRight size={14} />
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
            <div className="contact-block">
              <span className="label">Details</span>
              <div className="contact-detail-row"><span>Based in</span><span>{LOCATION}</span></div>
              <div className="contact-detail-row"><span>Local time</span><span>{time || "—"} (GMT+6)</span></div>
              <div className="contact-detail-row"><span>Status</span><span>Open to opportunities</span></div>
            </div>
          </div>
        </div>

        <div className="contact-bottom">
          <span>© {new Date().getFullYear()} Mohammad Sium</span>
          <span className="contact-bottom-mid">Designed &amp; built in Dhaka — React, Vite &amp; Framer Motion</span>
          <a href="#top" className="contact-top">Back to top <ArrowUpRight size={14} /></a>
        </div>
      </div>
    </section>
  )
}
