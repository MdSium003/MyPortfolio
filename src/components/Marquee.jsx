import { marqueeItems } from "../data/site"

export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems]

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((item, index) => (
          <span className="marquee-item" key={`${item}-${index}`}>
            {item}
            <span className="marquee-star">✳</span>
          </span>
        ))}
      </div>
    </div>
  )
}
