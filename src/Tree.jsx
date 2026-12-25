import { useId } from 'react'

// The Eco Bhoomi logo mark as strokes, listed in the order it grows.
const PATHS = [
  // hills
  'M12 706A272 272 0 0 1 340 694',
  'M12 830A188 188 0 0 1 272 751',
  'M100 846A105 105 0 0 1 236 826',
  'M228 915A272 272 0 0 1 670 705',
  'M312 915A188 188 0 0 1 670 834',
  'M395 915A105 105 0 0 1 600 885',
  // trunk and branches
  'M340 692V240',
  'M340 509C312 450 240 427 138 425',
  'M340 509C368 450 440 427 543 425',
  'M340 391L198 235',
  'M340 391L483 235',
  'M340 246L287 187',
  'M340 246L394 187',
  'M286 450L257 360',
  'M395 450L424 360',
  'M236 444L190 491',
  'M445 444L491 491',
  'M262 311H130',
  'M419 311H550',
  'M270 311L282 251',
  'M411 311L399 251',
  'M192 318L161 378',
  'M489 318L520 378',
  // canopy, both halves from the top
  'M344 102A103 103 0 0 0 250 171A98 98 0 0 0 139 309A106 106 0 0 0 108 465A93.5 93.5 0 0 0 283 520Q308 546 344 546',
  'M336 102A103 103 0 0 1 431 171A98 98 0 0 1 542 309A106 106 0 0 1 573 465A93.5 93.5 0 0 1 398 520Q372 546 336 546',
]

export default function Tree({ className = '' }) {
  const clip = useId()
  return (
    <svg className={`tree ${className}`} viewBox="12 12 657 904" fill="none" stroke="currentColor" strokeWidth="31" aria-hidden="true">
      <clipPath id={clip}>
        <rect x="27" y="27" width="627" height="874" rx="313" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        {PATHS.map((d, i) => (
          <path key={d} d={d} pathLength="1" style={{ '--i': i }} />
        ))}
      </g>
      <path d="M340 900.5A313 313 0 0 1 27.5 588V340A313 313 0 0 1 653.5 340V588A313 313 0 0 1 340 900.5" pathLength="1" style={{ '--i': 0 }} />
    </svg>
  )
}
