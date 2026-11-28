import { useEffect } from "react"
import { startScroll, stopScroll } from "../lib/scroll"

export default function useLockBody(locked) {
  useEffect(() => {
    if (!locked) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    stopScroll()

    return () => {
      document.body.style.overflow = previous
      startScroll()
    }
  }, [locked])
}
