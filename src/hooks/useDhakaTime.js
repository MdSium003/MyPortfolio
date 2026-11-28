import { useEffect, useState } from "react"

export default function useDhakaTime() {
  const [time, setTime] = useState("")

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date())

    setTime(format())
    const id = setInterval(() => setTime(format()), 30000)
    return () => clearInterval(id)
  }, [])

  return time
}
