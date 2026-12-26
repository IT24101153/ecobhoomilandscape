import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PHONE, PHONE_LINK } from './business.js'
import { content, homePath, savedLang } from './content.js'
import './index.css'
import './home.css'
import Tree from './Tree.jsx'

const lang = savedLang()
const t = content[lang]
document.documentElement.lang = lang

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main className="thanks container">
      <Tree className="grow" />
      <h1>{t.thanksTitle}</h1>
      <p>{t.thanksText}</p>
      <p className="call">
        {t.callUs}
        <a href={PHONE_LINK}>{PHONE}</a>
      </p>
      <a className="btn" href={homePath(lang)}>
        {t.backHome}
      </a>
    </main>
  </StrictMode>,
)
