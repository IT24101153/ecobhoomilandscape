import { useState } from 'react'
import flowers from './assets/services/flowers.webp'
import grassTurfing from './assets/services/grass-turfing.webp'
import interlocks from './assets/services/interlocks.webp'
import liveFoliage from './assets/services/live-foliage.webp'
import ornamentalStones from './assets/services/ornamental-stones.webp'
import rootBallPlants from './assets/services/root-ball-plants.webp'
import { SERVICES } from './business.js'

// Same order as SERVICES
const images = [grassTurfing, interlocks, ornamentalStones, rootBallPlants, flowers, liveFoliage]

export default function Services({ t, onBook }) {
  const [active, setActive] = useState(0)

  return (
    <section id="services" className="section container">
      <div className="section-head" data-reveal>
        <h2>{t.servicesTitle}</h2>
        <p>{t.servicesIntro}</p>
      </div>
      <div className="services">
        <ul>
          {t.services.map(([name, text, details], i) => (
            <li key={i} className={i === active ? 'current' : ''} data-reveal>
              <h3>
                <button aria-expanded={i === active} aria-controls={`service-${i}`} onClick={() => setActive(i)}>
                  {name}
                  <span className="plus" />
                </button>
              </h3>
              <div className="fold" id={`service-${i}`}>
                <div>
                  <img src={images[i]} alt="" loading="lazy" />
                  <p>{text}</p>
                  <p className="details">{details.join(', ')}</p>
                  <a href="#book" onClick={() => onBook(SERVICES[i])}>
                    {t.bookService}
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="service-stage" aria-hidden="true">
          {images.map((image, i) => (
            <img key={image} src={image} alt="" loading="lazy" className={i === active ? 'current' : ''} />
          ))}
        </div>
      </div>
    </section>
  )
}
