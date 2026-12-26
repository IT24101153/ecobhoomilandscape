export const COMPANY = 'Eco Bhoomi Landscaping PVT LTD'
// With www: the address without it redirects here.
export const SITE = 'https://www.ecobhoomikl.com'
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

export const AREAS = ['Kegalle', 'Ruwanwella', 'Mawanella', 'Warakapola', 'Rambukkana']

// Starting prices in rupees, shown on the public page and given to Google.
// Example: 'Grass Turfing': { from: 100, unit: 'sqft' }. unit is 'sqft' or 'item'.
// null shows "By quotation". The section stays hidden while every price is null.
export const PRICES = {
  'Grass Turfing': null,
  'Interlocks': null,
  'Ornamental Stones': null,
  'Root Ball Plants': null,
  'Flowers': null,
  'Live Foliage': null,
}

// Local date, not UTC: early mornings in Sri Lanka are still "yesterday" in UTC.
export const todayISO = () => new Date().toLocaleDateString('en-CA')
