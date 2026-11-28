// A tiny shared handle so overlays can pause the smooth-scroll engine.
export let lenisInstance = null

export function setLenis(instance) {
  lenisInstance = instance
}

export function stopScroll() {
  lenisInstance?.stop()
  document.documentElement.classList.add("scroll-locked")
}

export function startScroll() {
  lenisInstance?.start()
  document.documentElement.classList.remove("scroll-locked")
}
