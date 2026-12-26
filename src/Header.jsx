import { useEffect, useRef, useState } from 'react'
import { homePath } from './content.js'
import Tree from './Tree.jsx'

const SECTIONS = ['work', 'services', 'process']

export default function Header({ t, lang }) {
  const [floating, setFloating] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [marker, setMarker] = useState(null)
  const nav = useRef(null)
  const header = useRef(null)

  // Float once the top of the page has scrolled away.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setFloating(!entry.isIntersecting))
    observer.observe(document.getElementById('top'))
    return () => observer.disconnect()
  }, [])

  // The section crossing the middle of the screen is the active one.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) =>
          setActive((current) => (isIntersecting ? target.id : current === target.id ? '' : current)),
        ),
      { rootMargin: '-50% 0px -50% 0px' },
    )
    SECTIONS.forEach((id) => observer.observe(document.getElementById(id)))
    return () => observer.disconnect()
  }, [])

  // Slide the marker under the active link, also when fonts or language change its width.
  useEffect(() => {
    const place = () => {
      const link = nav.current.querySelector('[aria-current]')
      setMarker(link && { left: link.offsetLeft, width: link.offsetWidth })
    }
    place()
    const observer = new ResizeObserver(place)
    observer.observe(nav.current)
    return () => observer.disconnect()
  }, [active])

  useEffect(() => {
    if (!open) return
    const close = (event) => {
      if (event.key === 'Escape' || (event.type === 'pointerdown' && !header.current.contains(event.target)))
        setOpen(false)
    }
    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', close)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', close)
    }
  }, [open])

  return (
    <header ref={header} className={`header ${floating ? 'floating' : ''} ${open ? 'open' : ''}`}>
      <div className="bar">
        <a className="brand" href="#top">
          <Tree />
          <strong>Eco Bhoomi</strong>
        </a>
        <nav id="site-nav" onClick={() => setOpen(false)}>
          <div className="links" ref={nav}>
            <span className="marker" style={marker ? { ...marker, opacity: 1 } : undefined} />
            {SECTIONS.map((id) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
                {t.nav[id]}
              </a>
            ))}
            <a className="menu-book" href="#book">
              {t.book}
            </a>
          </div>
        </nav>
        <div className="tools">
          <div className="lang" role="group" aria-label={t.language} data-lang={lang}>
            <a href={homePath('en')} aria-current={lang === 'en' ? 'page' : undefined} lang="en" hrefLang="en" aria-label="English">
              EN
            </a>
            <a href={homePath('si')} aria-current={lang === 'si' ? 'page' : undefined} lang="si" hrefLang="si" aria-label="සිංහල">
              සිං
            </a>
          </div>
          <a className="btn header-book" href="#book">
            {t.book}
          </a>
          <button className="menu-button" aria-label={t.menu} aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
