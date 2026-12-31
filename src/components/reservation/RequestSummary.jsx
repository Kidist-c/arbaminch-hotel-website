import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { buildWhatsAppUrl } from '../../data/contact'
import { summarizeReservation, toMessage } from '../../utils/reservation'
import Button from '../common/Button'

function RequestSummary({ values, onEdit }) {
  const headingRef = useRef(null)
  const [copyStatus, setCopyStatus] = useState('')
  const rows = summarizeReservation(values)
  const message = toMessage(rows)
  const whatsAppUrl = buildWhatsAppUrl(message)

  // Move focus so keyboard and screen reader users land on the result
  useEffect(() => headingRef.current.focus(), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopyStatus('Summary copied.')
    } catch {
      setCopyStatus('Copying failed. Select the text above and copy it manually.')
    }
  }

  return (
    <section aria-labelledby="summary-title">
      <h2 id="summary-title" ref={headingRef} tabIndex={-1} className="font-serif text-4xl text-forest">
        Your request summary
      </h2>
      <p className="mt-3 font-semibold">Not sent and not confirmed. No room is being held.</p>
      <dl className="mt-6 border-t border-line">
        {rows.map(([label, value]) => (
          <div key={label} className="grid gap-1 border-b border-line py-3 sm:grid-cols-3">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="wrap-anywhere whitespace-pre-line sm:col-span-2">{value}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-8 font-serif text-2xl text-forest">What you can do next</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Edit the details, or copy the summary to keep it.
        {whatsAppUrl && ' You can also open it in WhatsApp, where nothing is sent until you press send.'}{' '}
        For a real stay, contact an actual hotel directly to check availability and book.
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button onClick={copy}>Copy summary</Button>
        <Button variant="outline" onClick={onEdit}>Edit details</Button>
        {whatsAppUrl && (
          <a href={whatsAppUrl} target="_blank" rel="noreferrer" className="rounded-full border border-forest px-8 py-4 text-center text-sm font-semibold text-forest">
            Open in WhatsApp
          </a>
        )}
      </div>
      <p role="status" className="mt-3 text-sm">{copyStatus}</p>
      <Link to="/rooms" className="inline-block py-2 text-sm font-semibold text-forest underline">
        Browse rooms
      </Link>
    </section>
  )
}

export default RequestSummary
