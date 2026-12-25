export const COMPANY = 'Eco Bhoomi Landscaping PVT LTD'
export const PHONE = '072 640 8906'
export const PHONE_LINK = 'tel:+94726408906'
export const WHATSAPP = 'https://wa.me/94726408906'
export const FACEBOOK = 'https://www.facebook.com/Ecobhoomi.lk/'
export const SERVICES = [
  'Grass Turfing',
  'Interlocks',
  'Ornamental Stones',
  'Root Ball Plants',
  'Flowers',
  'Live Foliage',
]

// Local date, not UTC: early mornings in Sri Lanka are still "yesterday" in UTC.
export const todayISO = () => new Date().toLocaleDateString('en-CA')
