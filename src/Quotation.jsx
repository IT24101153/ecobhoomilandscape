import { useRef, useState } from 'react'
import logo from './assets/logo.jpg'
import { COMPANY, PHONE, SERVICES, todayISO } from './business.js'
import Field from './Field.jsx'
import Tree from './Tree.jsx'
import { labourLabel, longDate, quoteTotals, rs } from './quote.js'

export default function Quotation() {
  const [customer, setCustomer] = useState({ name: '', phone: '', location: '', date: todayISO() })
  const [items, setItems] = useState([])
  const [labours, setLabours] = useState([])
  const [transport, setTransport] = useState('')
  const [unit, setUnit] = useState('Sq.Ft')
  const [error, setError] = useState('')
  const preview = useRef(null)
  const totals = quoteTotals(items, labours, transport)

  const customerField = (key) => ({
    value: customer[key],
    onChange: (e) => setCustomer({ ...customer, [key]: e.target.value }),
  })
  const removeAt = (list, index) => list.filter((_, i) => i !== index)

  // The browser checks required, min and step before these run.
  function addItem(event) {
    event.preventDefault()
    const form = event.currentTarget
    const { name, quantity, price } = Object.fromEntries(new FormData(form))
    setItems([...items, { name: name.trim(), unit, quantity: Number(quantity), price: Number(price) }])
    setError('')
    form.reset()
    form.elements.name.focus()
  }

  function addLabour(event) {
    event.preventDefault()
    const form = event.currentTarget
    const { count, costPerDay, days } = Object.fromEntries(new FormData(form))
    setLabours([...labours, { count: Number(count), costPerDay: Number(costPerDay), days: Number(days) }])
    form.reset()
  }

  function checkReady() {
    const problem = !items.length
      ? 'Add at least one item first.'
      : !customer.date || customer.date < todayISO()
        ? 'The quotation date cannot be empty or in the past.'
        : ''
    setError(problem)
    return !problem
  }

  async function download() {
    if (!checkReady()) return
    try {
      const { downloadQuotation } = await import('./quotationPdf.js')
      await downloadQuotation({ customer, items, labours, totals })
    } catch (err) {
      console.error(err)
      setError('The PDF could not be created. Check your connection and try again.')
    }
  }

  return (
    <div className="admin">
      <header className="admin-header">
        <div className="container brand">
          <Tree />
          <div>
            <h1>Quotation Generator</h1>
            <small>{COMPANY}</small>
          </div>
        </div>
      </header>

      <main className="container admin-grid">
        <div className="admin-forms">
          <section className="card">
            <h2>Customer Details</h2>
            <div className="fields two">
              <Field label="Customer name" {...customerField('name')} />
              <Field label="Phone number" type="tel" {...customerField('phone')} />
              <Field label="Location" {...customerField('location')} />
              <Field label="Date" type="date" min={todayISO()} {...customerField('date')} />
            </div>
          </section>

          <section className="card">
            <h2>Items</h2>
            <form className="fields item-fields" onSubmit={addItem}>
              <Field label="Item name" name="name" required pattern=".*\S.*" title="Enter an item name" list="services" autoComplete="off" />
              <datalist id="services">
                {SERVICES.map((service) => (
                  <option key={service} value={service} />
                ))}
              </datalist>
              <Field label="Unit" as="select" value={unit} onChange={(e) => setUnit(e.target.value)}>
                <option>Sq.Ft</option>
                <option>Quantity</option>
              </Field>
              <Field label={unit} name="quantity" type="number" inputMode="decimal" min="0.001" step="any" required />
              <Field label="Price (Rs.)" name="price" type="number" inputMode="decimal" min="0" step="0.01" required />
              <button className="btn">Add Item</button>
            </form>
            {items.length > 0 && (
              <table className="rows">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th className="num">Qty</th>
                    <th>Unit</th>
                    <th className="num">Price</th>
                    <th className="num">Total</th>
                    <th>
                      <span className="sr-only">Remove</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, i) => (
                    <tr key={i}>
                      <td>{item.name}</td>
                      <td className="num">{item.quantity}</td>
                      <td>{item.unit}</td>
                      <td className="num">{rs(item.price)}</td>
                      <td className="num strong">{rs(item.quantity * item.price)}</td>
                      <td>
                        <button className="remove" aria-label={`Remove ${item.name}`} onClick={() => setItems(removeAt(items, i))}>
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            <p className="subtotal">
              Subtotal <strong>{rs(totals.subtotal)}</strong>
            </p>
          </section>

          <section className="card">
            <h2>Labour Cost (optional)</h2>
            <form className="fields labour-fields" onSubmit={addLabour}>
              <Field label="Labourers" name="count" as="select">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </Field>
              <Field label="Cost per day (Rs.)" name="costPerDay" type="number" inputMode="decimal" min="0.01" step="0.01" required />
              <Field label="Days worked" name="days" type="number" inputMode="decimal" min="0.5" step="0.5" required />
              <button className="btn btn-outline">Add Labour</button>
            </form>
            {labours.length > 0 && (
              <ul className="labour-list">
                {labours.map((labour, i) => (
                  <li key={i}>
                    <span>{labourLabel(labour)}</span>
                    <strong>{rs(labour.count * labour.costPerDay * labour.days)}</strong>
                    <button className="remove" aria-label={`Remove ${labourLabel(labour)}`} onClick={() => setLabours(removeAt(labours, i))}>
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="card">
            <h2>Transport Cost (optional)</h2>
            <Field label="Amount (Rs.)" type="number" inputMode="decimal" min="0" step="0.01" value={transport} onChange={(e) => setTransport(e.target.value)} />
          </section>
        </div>

        <aside className="card summary">
          <h2>Summary</h2>
          <dl>
            <div><dt>Items subtotal</dt><dd>{rs(totals.subtotal)}</dd></div>
            <div><dt>Labour total</dt><dd>{rs(totals.labour)}</dd></div>
            <div><dt>Transport</dt><dd>{rs(totals.transport)}</dd></div>
            <div className="grand"><dt>Grand total</dt><dd>{rs(totals.grand)}</dd></div>
          </dl>
          <p className="field-error" role="alert">{error}</p>
          <button className="btn btn-outline" onClick={() => checkReady() && preview.current.showModal()}>
            Preview Invoice
          </button>
          <button className="btn" onClick={download}>Download PDF</button>
        </aside>
      </main>

      <dialog ref={preview} className="preview" aria-labelledby="preview-title">
        <div className="preview-head">
          <img src={logo} alt="" width="80" height="80" />
          <div>
            <h2 id="preview-title">{COMPANY}</h2>
            <p>Phone: {PHONE}</p>
            <p>{SERVICES.join(' • ')}</p>
          </div>
        </div>
        <dl className="preview-meta">
          <div><dt>Date</dt><dd>{longDate(customer.date)}</dd></div>
          <div><dt>Customer</dt><dd>{customer.name || '-'}</dd></div>
          <div><dt>Phone</dt><dd>{customer.phone || '-'}</dd></div>
          <div><dt>Location</dt><dd>{customer.location || '-'}</dd></div>
        </dl>
        <dl>
          {items.map((item, i) => (
            <div key={i}>
              <dt>{item.name} <small>{item.quantity} {item.unit} × {rs(item.price)}</small></dt>
              <dd>{rs(item.quantity * item.price)}</dd>
            </div>
          ))}
          <div className="strong"><dt>Items subtotal</dt><dd>{rs(totals.subtotal)}</dd></div>
          {labours.map((labour, i) => (
            <div key={i}><dt>{labourLabel(labour)}</dt><dd>{rs(labour.count * labour.costPerDay * labour.days)}</dd></div>
          ))}
          {totals.transport > 0 && <div><dt>Transport</dt><dd>{rs(totals.transport)}</dd></div>}
          <div className="grand"><dt>Grand total</dt><dd>{rs(totals.grand)}</dd></div>
        </dl>
        <form method="dialog" className="actions">
          <button className="btn btn-outline">Back to Edit</button>
          <button className="btn" type="button" onClick={() => { preview.current.close(); download() }}>Download PDF</button>
        </form>
      </dialog>
    </div>
  )
}
