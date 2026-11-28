import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { navLinks, socials, EMAIL } from "../data/site"
import useLockBody from "../hooks/useLockBody"
import useDhakaTime from "../hooks/useDhakaTime"
import { ArrowUpRight, Close } from "./Icons"
import { socialIcons } from "./Icons"

const ease = [0.22, 1, 0.36, 1]

export default function Nav({ ready }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const time = useDhakaTime()

  useLockBody(open)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? "nav--scrolled" : ""} ${open ? "nav--open" : ""}`}
        initial={{ y: -32, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.9, delay: 0.15, ease }}
      >
        <div className="nav-inner">
          <a className="nav-logo" href="#top" aria-label="Mohammad Sium, back to top" onClick={() => setOpen(false)}>
            <span className="nav-logo-text">SIUM</span>
            <span className="nav-logo-dot">®</span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <span className="availability">
              <span className="availability-dot" />
              Open to work
            </span>
            <a className="nav-cta" href="#contact">
              Let’s talk
              <ArrowUpRight size={14} />
            </a>
            <button
              className="menu-toggle"
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <Close size={22} /> : <span className="menu-toggle-lines"><span /><span /></span>}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mobile-menu-inner">
              <span className="mobile-menu-label label">Menu — 2026</span>
              <nav className="mobile-menu-links" aria-label="Mobile">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    className="mobile-menu-link"
                    onClick={() => setOpen(false)}
                    initial={{ y: 48, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.12 + index * 0.06, ease }}
                  >
                    <span className="mobile-menu-index">0{index + 1}</span>
                    <span>{link.label}</span>
                    <ArrowUpRight size={26} />
                  </motion.a>
                ))}
              </nav>

              <motion.div
                className="mobile-menu-foot"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45, duration: 0.6 }}
              >
                <a className="mobile-menu-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <div className="mobile-menu-socials">
                  {socials.map((social) => {
                    const Icon = socialIcons[social.label]
                    return (
                      <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}>
                        <Icon size={18} />
                      </a>
                    )
                  })}
                </div>
                <span className="mobile-menu-time">Dhaka · {time || "—"}</span>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
