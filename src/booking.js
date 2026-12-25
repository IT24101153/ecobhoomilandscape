import { WHATSAPP } from './business.js'

// Returns the names of the invalid fields, in form order.
export function invalidFields(booking, today) {
  const valid = {
    name: booking.name.trim(),
    phone: /^(0|\+?94)\d{9}$/.test(booking.phone.replace(/[\s-]/g, '')),
    location: booking.location.trim(),
    service: booking.service,
    date: booking.date && booking.date >= today,
  }
  return Object.keys(valid).filter((field) => !valid[field])
}

export function whatsappLink(booking) {
  const lines = [
    'Hello Eco Bhoomi, I would like to book a site visit.',
    `Name: ${booking.name}`,
    `Phone: ${booking.phone}`,
    `Location: ${booking.location}`,
    `Service: ${booking.service}`,
    `Date: ${booking.date} (${booking.time})`,
  ]
  if (booking.message.trim()) lines.push(`Message: ${booking.message}`)
  return `${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`
}
