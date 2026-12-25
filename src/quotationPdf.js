import { jsPDF } from 'jspdf'
import { autoTable } from 'jspdf-autotable'
import logoUrl from './assets/logo.jpg'
import { COMPANY, PHONE, SERVICES, todayISO } from './business.js'
import { labourLabel, longDate, rs } from './quote.js'

const MARGIN = 15
const GREEN = [46, 125, 50]
const DARK_GREEN = [27, 94, 32]

// shortcut: built-in PDF fonts cover Latin letters only, embed a Sinhala font if names are typed in Sinhala.
export async function downloadQuotation({ customer, items, labours, totals }) {
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.getWidth()

  const logo = new Image()
  logo.src = logoUrl
  const hasLogo = await logo.decode().then(() => true, () => false)
  if (hasLogo) doc.addImage(logo, 'JPEG', MARGIN, 12, 32, 32)
  const textX = hasLogo ? MARGIN + 38 : MARGIN

  doc.setFontSize(16).setTextColor(...DARK_GREEN).text(COMPANY, textX, 20)
  doc.setFontSize(10).setTextColor(60).text(`Phone: ${PHONE}`, textX, 26)
  doc.setFontSize(8.5).setTextColor(...GREEN)
  doc.text(doc.splitTextToSize(SERVICES.join('  •  '), pageWidth - MARGIN - textX), textX, 32)
  doc.setDrawColor(200).line(MARGIN, 50, pageWidth - MARGIN, 50)

  const details = doc.setFontSize(11).splitTextToSize(
    [
      `Date: ${longDate(customer.date)}`,
      `Customer Name: ${customer.name}`,
      `Phone: ${customer.phone}`,
      `Location: ${customer.location}`,
    ].join('\n'),
    pageWidth - MARGIN * 2,
  )
  doc.setTextColor(20).text(details, MARGIN, 58, { lineHeightFactor: 1.5 })

  const table = { theme: 'grid', margin: { left: MARGIN, right: MARGIN, bottom: 25 } }
  autoTable(doc, {
    ...table,
    startY: 58 + details.length * 6 + 2,
    head: [['#', 'Item', 'Qty', 'Unit', 'Price', 'Total']],
    body: items.map((item, i) => [
      i + 1,
      item.name,
      item.quantity,
      item.unit,
      rs(item.price),
      rs(item.quantity * item.price),
    ]),
    headStyles: { fillColor: GREEN, textColor: 255 },
    columnStyles: {
      0: { cellWidth: 10, halign: 'center' },
      2: { cellWidth: 20, halign: 'center' },
      3: { cellWidth: 22, halign: 'center' },
      4: { cellWidth: 32, halign: 'right' },
      5: { cellWidth: 36, halign: 'right' },
    },
  })

  const summary = [
    ['Items Subtotal', rs(totals.subtotal)],
    ...labours.map((l) => [labourLabel(l), rs(l.count * l.costPerDay * l.days)]),
  ]
  if (totals.transport > 0) summary.push(['Transport', rs(totals.transport)])
  autoTable(doc, {
    ...table,
    startY: doc.lastAutoTable.finalY + 10,
    rowPageBreak: 'avoid',
    body: [
      ...summary,
      ['Grand Total', rs(totals.grand)].map((content) => ({
        content,
        styles: { fontStyle: 'bold', fontSize: 11, fillColor: [232, 245, 233], textColor: DARK_GREEN },
      })),
    ],
    columnStyles: { 1: { cellWidth: 45, halign: 'right' } },
  })

  doc.setFontSize(9).setTextColor(120)
  doc.text([`Generated on: ${longDate(todayISO())}`, COMPANY], MARGIN, 283)

  const safeName = customer.name.replace(/[^a-zA-Z0-9]+/g, '') || 'Quotation'
  doc.save(`${safeName}_ecobhoomi_${todayISO()}.pdf`)
}
