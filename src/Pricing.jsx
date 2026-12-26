import { PRICES, SERVICES } from './business.js'
import { rs } from './quote.js'

export default function Pricing({ t }) {
  if (!SERVICES.some((name) => PRICES[name])) return null
  return (
    <section id="pricing" className="section container">
      <div className="section-head" data-reveal>
        <h2>{t.pricingTitle}</h2>
        <p>{t.pricingIntro}</p>
      </div>
      <dl className="prices" data-reveal>
        {SERVICES.map((name, i) => {
          const price = PRICES[name]
          return (
            <div key={name}>
              <dt>{t.services[i][0]}</dt>
              <dd>{price ? t.priceFrom[price.unit].replace('{price}', rs(price.from)) : t.priceAsk}</dd>
            </div>
          )
        })}
      </dl>
    </section>
  )
}
