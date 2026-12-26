import { useState, useSyncExternalStore } from 'react'
import { invalidFields, whatsappLink } from './booking.js'
import { SERVICES, todayISO } from './business.js'
import Field from './Field.jsx'

const noSubscription = () => () => {}

export default function BookingForm({ t, service, onServiceChange }) {
  const [invalid, setInvalid] = useState([])
  const [status, setStatus] = useState('idle')
  const [link, setLink] = useState('')
  // Browser only: the page's HTML is made at build time, on an earlier day.
  const today = useSyncExternalStore(noSubscription, todayISO, () => undefined)
  const text = t.form
  const error = (field) => invalid.includes(field) && t.errors[field]

  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const booking = Object.fromEntries(new FormData(form))
    const fields = invalidFields(booking, todayISO())
    setInvalid(fields)
    setStatus('idle')
    if (fields.length) {
      form.elements[fields[0]].focus()
      return
    }

    setLink(whatsappLink(booking))
    setStatus('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          subject: `New booking: ${booking.service}, ${booking.date}`,
          from_name: 'Eco Bhoomi website',
          ...booking,
        }),
      })
      if (!response.ok) throw new Error(`Web3Forms returned ${response.status}`)
      form.reset()
      onServiceChange('')
      setStatus('idle')
      window.location.assign('/thank-you.html')
    } catch (err) {
      console.error(err)
      setStatus('failed')
    }
  }

  return (
    <form className="booking-form" onSubmit={submit} noValidate>
      <Field label={text.name} name="name" autoComplete="name" error={error('name')} />
      <Field label={text.phone} name="phone" type="tel" autoComplete="tel" placeholder="072 123 4567" error={error('phone')} />
      <Field label={text.location} name="location" placeholder={text.locationHint} error={error('location')} />
      <Field label={text.service} name="service" as="select" value={service} onChange={(e) => onServiceChange(e.target.value)} error={error('service')}>
        <option value="" disabled>
          {text.choose}
        </option>
        {SERVICES.map((name, i) => (
          <option key={name} value={name}>
            {t.services[i][0]}
          </option>
        ))}
        <option value="Full garden">{text.fullGarden}</option>
      </Field>
      <Field label={text.date} name="date" type="date" min={today} error={error('date')} />
      <fieldset className="field">
        <legend>{text.time}</legend>
        <div className="choices">
          <label>
            <input type="radio" name="time" value="Morning" defaultChecked />
            <span>{text.morning}</span>
          </label>
          <label>
            <input type="radio" name="time" value="Afternoon" />
            <span>{text.afternoon}</span>
          </label>
        </div>
      </fieldset>
      <Field label={text.message} name="message" as="textarea" rows="4" className="wide" placeholder={text.messageHint} />
      <div className="wide form-end">
        <button className="btn" disabled={status === 'sending'}>
          {status === 'sending' ? text.sending : text.submit}
        </button>
        <div role="status">
          {status === 'failed' && (
            <p className="notice field-error">
              {text.failed}{' '}
              <a href={link} target="_blank" rel="noopener noreferrer">
                {text.sendWhatsapp}
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </form>
  )
}
