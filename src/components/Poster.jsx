export default function Poster({ variant = "agami", className = "" }) {
  if (variant === "learn") {
    return (
      <div className={`poster poster--learn ${className}`} role="img" aria-label="LearnIT learning management system poster">
        <span className="poster-kicker">PERN · LMS · 2026</span>
        <div className="poster-learn-type">
          <span>Learn</span>
          <span className="poster-outline">IT</span>
        </div>
        <div className="poster-learn-cards" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="poster-foot">
          <span>Every course. Every role.</span>
          <span>06 / 06</span>
        </div>
      </div>
    )
  }

  if (variant === "dak") {
    return (
      <div className={`poster poster--dak ${className}`} role="img" aria-label="DakPakhi microfinance poster">
        <span className="poster-kicker">AI · Fintech · 2026</span>
        <svg className="poster-bird" viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <path d="M4 54c18-2 26-12 34-30 3 16 8 26 20 34 7 5 15 7 24 4" />
          <path d="M38 24c4-9 11-15 20-17-3 8-3 14 0 21" />
          <circle cx="92" cy="16" r="2.4" fill="currentColor" stroke="none" />
        </svg>
        <div className="poster-center poster-center--left">
          <span className="poster-serif">Dak</span>
          <span className="poster-sans">Pakhi</span>
        </div>
        <div className="poster-foot">
          <span>Finance for the rest of us</span>
          <span>01</span>
        </div>
      </div>
    )
  }

  if (variant === "waifu") {
    return (
      <div className={`poster poster--waifu ${className}`} role="img" aria-label="Anime Waifu 3D AI companion poster">
        <span className="poster-kicker">3D · Realtime · 2025</span>
        <div className="poster-orbit poster-orbit--left" aria-hidden="true" />
        <div className="poster-center">
          <span className="poster-serif">Anime</span>
          <span className="poster-serif poster-italic">Waifu</span>
        </div>
        <span className="poster-badge">Live in your browser</span>
        <div className="poster-foot">
          <span>Gemini × ElevenLabs × Three.js</span>
          <span>02</span>
        </div>
      </div>
    )
  }

  if (variant === "biz") {
    return (
      <div className={`poster poster--biz ${className}`} role="img" aria-label="BizPilot AI business plan poster">
        <span className="poster-kicker">Hackathon · 2025</span>
        <div className="poster-biz-type">
          <span>BIZ</span>
          <span className="poster-biz-pill">PILOT</span>
        </div>
        <p className="poster-biz-note">Idea → model → roadmap</p>
        <div className="poster-foot">
          <span>BUP CSE Tech Carnival</span>
          <span>04</span>
        </div>
      </div>
    )
  }

  return (
    <div className={`poster poster--agami ${className}`} role="img" aria-label="AgamiOps AI business model poster">
      <span className="poster-kicker">AI · Business · 2026</span>
      <div className="poster-orbit poster-orbit--right" aria-hidden="true" />
      <div className="poster-center poster-center--left">
        <span className="poster-serif">Marking</span>
        <span className="poster-sans">the future.</span>
      </div>
      <div className="poster-foot">
        <span>AgamiOps — AI business models</span>
        <span>05</span>
      </div>
    </div>
  )
}
