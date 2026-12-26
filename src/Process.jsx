import { useEffect, useRef, useState } from 'react'
import interlockDriveway from './assets/work/interlock-driveway.webp'
import soilPreparation from './assets/work/soil-preparation.webp'

// A garden plan that draws itself, with its measurements last.
const Plan = () => (
  <svg className="plan" viewBox="0 0 600 450" aria-hidden="true">
    {[
      'M110 70H520V360H110Z',
      'M110 70H290V190H110Z',
      'M110 130H290M200 70V130',
      'M250 190C250 270 380 250 380 360',
      'M290 190C300 235 425 240 425 360',
      'M440 130m-38 0a38 38 0 1 0 76 0a38 38 0 1 0-76 0',
      'M440 130m-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0',
      'M180 290m-30 0a30 30 0 1 0 60 0a30 30 0 1 0-60 0',
      'M180 290m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0',
    ].map((d, i) => (
      <path key={d} d={d} pathLength="1" style={{ '--i': i }} />
    ))}
    <g className="measure">
      {['M110 400H520', 'M110 390V410M520 390V410', 'M70 70V360', 'M60 70H80M60 360H80'].map((d, i) => (
        <path key={d} d={d} pathLength="1" style={{ '--i': i + 9 }} />
      ))}
    </g>
  </svg>
)

export default function Process({ t }) {
  const [active, setActive] = useState(0)
  const list = useRef(null)

  useEffect(() => {
    const steps = [...list.current.children]
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(steps.indexOf(entry.target))),
      { rootMargin: '-55% 0px -45% 0px' },
    )
    steps.forEach((step) => observer.observe(step))
    return () => observer.disconnect()
  }, [])

  const [title, items, labour, transport, total] = t.quote
  const scenes = [
    <Plan key="plan" />,
    <div key="quote" className="paper" aria-hidden="true">
      <strong>{title}</strong>
      {[items, labour, transport, total].map((label, i) => (
        <p key={i} style={{ '--i': i }}>
          {label}
          <span />
        </p>
      ))}
    </div>,
    <img key="ground" src={soilPreparation} alt="" loading="lazy" />,
    <img key="finish" src={interlockDriveway} alt="" loading="lazy" />,
  ]

  return (
    <section id="process" className="process">
      <div className="container">
        <h2 data-reveal>{t.processTitle}</h2>
        <div className="process-grid">
          <div className="stage">
            <div className="scenes">
              {scenes.map((scene, i) => (
                <div key={i} className={`scene ${i <= active ? 'shown' : ''} ${i === active ? 'current' : ''}`}>
                  {scene}
                </div>
              ))}
            </div>
          </div>
          <ol className="steps" ref={list}>
            {t.steps.map(([name, text], i) => (
              <li key={i} className={i === active ? 'current' : ''}>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
