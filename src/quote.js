export function quoteTotals(items, labours, transport) {
  const subtotal = items.reduce((sum, i) => sum + i.quantity * i.price, 0)
  const labour = labours.reduce((sum, l) => sum + l.count * l.costPerDay * l.days, 0)
  const transportCost = Math.max(0, Number(transport) || 0)
  return { subtotal, labour, transport: transportCost, grand: subtotal + labour + transportCost }
}

export const rs = (amount) =>
  'Rs. ' + amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export const labourLabel = (l) =>
  `${l.count} Labourer${l.count > 1 ? 's' : ''} (${l.days} day${l.days === 1 ? '' : 's'} @ ${rs(l.costPerDay)}/day)`

export const longDate = (iso) =>
  iso &&
  new Date(iso + 'T00:00').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
