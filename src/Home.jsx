import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import leaf from './assets/leaf.webp'
import interlockDriveway from './assets/work/interlock-driveway.webp'
import layingInterlocks from './assets/work/laying-interlocks.webp'
import shadedLawn from './assets/work/shaded-lawn.webp'
import sideLawn from './assets/work/side-lawn.webp'
import soilPreparation from './assets/work/soil-preparation.webp'
import BookingForm from './BookingForm.jsx'
import { COMPANY, FACEBOOK, PHONE, PHONE_LINK, WHATSAPP } from './business.js'
import { content } from './content.js'
import Header from './Header.jsx'
import './home.css'
import Process from './Process.jsx'
import Services from './Services.jsx'
import Tree from './Tree.jsx'

// Same order as content.work
const workImages = [shadedLawn, interlockDriveway, sideLawn, soilPreparation, layingInterlocks]

function savedLang() {
  try {
    return localStorage.getItem('lang') === 'si' ? 'si' : 'en'
  } catch {
    return 'en' // storage can be blocked
  }
}

// Each word animates on its own; --i sets its turn.
const Words = ({ text }) =>
  text.split(' ').map((word, i) => (
    <span key={i}>
      <span className="word" style={{ '--i': i }}>
        <span>{word}</span>
      </span>{' '}
    </span>
  ))

export default function Home() {
  const [lang, setLang] = useState(savedLang)
  const [service, setService] = useState('')
  const t = content[lang]

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // Elements marked data-reveal animate in once, the first time they are seen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return
          target.dataset.reveal = 'in'
          observer.unobserve(target)
        }),
      { rootMargin: '0px 0px -12% 0px' },
    )
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  function changeLang(next) {
    if (next === lang) return
    try {
      localStorage.setItem('lang', next)
    } catch {
      // storage can be blocked, the choice then lasts for this visit
    }
    if (document.startViewTransition) document.startViewTransition(() => flushSync(() => setLang(next)))
    else setLang(next)
  }

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <span id="top" />
      <Header t={t} lang={lang} onLangChange={changeLang} />

      <main id="main">
        <section className="hero">
          <img className="hero-leaf" src={leaf} alt="" fetchPriority="high" />
          <div className="hero-inner">
            <Tree className="grow" />
            <div className="hero-text">
              <h1 key={lang}>
                <Words text={t.headline} />
              </h1>
              <div className="hero-side">
                <p>{t.intro}</p>
                <div className="actions">
                  <a className="btn btn-light" href="#book">
                    {t.book}
                  </a>
                  <a className="btn btn-clear" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <p className="statement container" style={{ '--count': t.statement.split(' ').length }}>
          <Words text={t.statement} />
        </p>

        <section id="work" className="section container">
          <div className="section-head" data-reveal>
            <h2>{t.workTitle}</h2>
            <p>
              {t.workIntro}{' '}
              <a href={FACEBOOK} target="_blank" rel="noopener noreferrer">
                {t.facebook}
              </a>
            </p>
          </div>
          <div className="gallery">
            {t.work.map(([title, text], i) => (
              <figure key={i} data-reveal>
                <div className="frame">
                  <img src={workImages[i]} alt="" loading="lazy" />
                </div>
                <figcaption>
                  <strong>{title}</strong> {text}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <Services t={t} onBook={setService} />
        <Process t={t} />

        <section id="book" className="section container booking">
          <div data-reveal>
            <h2>{t.bookTitle}</h2>
            <p>{t.bookIntro}</p>
            <p className="call">
              {t.callUs}
              <a href={PHONE_LINK}>{PHONE}</a>
            </p>
          </div>
          <div data-reveal>
            <BookingForm t={t} service={service} onServiceChange={setService} />
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <div className="footer-top">
            <div data-reveal>
              <Tree className="grow" />
            </div>
            <address>
              <a href={PHONE_LINK}>{PHONE}</a>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              <a href={FACEBOOK} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </address>
          </div>
          <p className="wordmark" aria-hidden="true">
            Eco Bhoomi
          </p>
          <div className="footer-end">
            <p>{COMPANY}</p>
            <p>{t.areas}</p>
            <p>{t.note}</p>
          </div>
        </div>
      </footer>
    </>
  )
}
