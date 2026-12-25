import { useState } from 'react'
import { invalidFields, whatsappLink } from './booking.js'
import { SERVICES, todayISO } from './business.js'
import Field from './Field.jsx'

const API_URL = import.meta.env.VITE_APPOINTMENT_API_URL

export default function BookingForm({ t, service, onServiceChange }) {
  const [invalid, setInvalid] = useState([])
  const [status, setStatus] = useState('idle')
  const [link, setLink] = useState('')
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

    const whatsapp = whatsappLink(booking)
    setLink(whatsapp)
    if (!API_URL) {
      window.open(whatsapp, '_blank', 'noopener')
      setStatus('whatsapp')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(booking),
      })
      if (!response.ok) throw new Error(`Appointment API returned ${response.status}`)
      form.reset()
      onServiceChange('')
      setStatus('sent')
    } catch (err) {
      console.error(err)
      setStatus('failed')
    }
  }

  const whatsappAnchor = (label) => (
    <a href={link} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  )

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
      <Field label={text.date} name="date" type="date" min={todayISO()} error={error('date')} />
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
          {status === 'sending' ? text.sending : API_URL ? text.submit : text.submitWhatsapp}
        </button>
        <div role="status">
          {status === 'whatsapp' && (
            <p className="notice">
              {text.whatsappOpened} {whatsappAnchor(text.openWhatsapp)}
            </p>
          )}
          {status === 'sent' && (
            <p className="notice">
              <svg className="check" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" />
              </svg>
              {text.sent}
            </p>
          )}
          {status === 'failed' && (
            <p className="notice field-error">
              {text.failed} {whatsappAnchor(text.sendWhatsapp)}.
            </p>
          )}
        </div>
      </div>
    </form>
  )
}
