import { useCallback, useEffect, useState } from "react"
import { AnimatePresence } from "framer-motion"
import { projects } from "./data/projects"
import useLenis from "./hooks/useLenis"
import useLockBody from "./hooks/useLockBody"
import Preloader from "./components/Preloader"
import Cursor from "./components/Cursor"
import ScrollProgress from "./components/ScrollProgress"
import Nav from "./components/Nav"
import Hero from "./components/Hero"
import Marquee from "./components/Marquee"
import Manifesto from "./components/Manifesto"
import Work from "./components/Work"
import Experiments from "./components/Experiments"
import About from "./components/About"
import Toolkit from "./components/Toolkit"
import Contact from "./components/Contact"
import ProjectModal from "./components/ProjectModal"

export default function App() {
  const [loading, setLoading] = useState(
    () => !(import.meta.env.DEV && new URLSearchParams(window.location.search).has("skipIntro")),
  )
  const [activeProject, setActiveProject] = useState(null)

  useLenis()
  useLockBody(loading)

  useEffect(() => {
    document.documentElement.classList.toggle("is-loading", loading)
  }, [loading])

  const finishLoading = useCallback(() => setLoading(false), [])
  const closeProject = useCallback(() => setActiveProject(null), [])

  const openProject = useCallback((project) => setActiveProject(project), [])

  const nextProject = useCallback(() => {
    setActiveProject((current) => {
      if (!current) return current
      const index = projects.findIndex((item) => item.slug === current.slug)
      return projects[(index + 1) % projects.length]
    })
  }, [])

  return (
    <>
      <AnimatePresence>{loading ? <Preloader onComplete={finishLoading} /> : null}</AnimatePresence>
      <ScrollProgress />
      <Cursor />
      <Nav ready={!loading} />

      <main id="main">
        <Hero ready={!loading} />
        <Marquee />
        <Manifesto />
        <Work onOpen={openProject} />
        <Experiments />
        <About />
        <Toolkit />
        <Contact />
      </main>

      <AnimatePresence>
        {activeProject ? (
          <ProjectModal
            key="project-modal"
            project={activeProject}
            onClose={closeProject}
            onNext={nextProject}
          />
        ) : null}
      </AnimatePresence>
    </>
  )
}
