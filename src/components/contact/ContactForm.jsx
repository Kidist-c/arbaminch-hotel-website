import { useState } from 'react'
import { validateContact } from '../../utils/validateContact'
import Button from '../common/Button'
import FormField from './FormField'

const emptyValues = { name: '', email: '', subject: '', message: '' }

function ContactForm() {
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const handleChange = ({ target: { name, value } }) => {
    const next = { ...values, [name]: value }
    setValues(next)
    // Clear a shown error as soon as the field is fixed
    if (errors[name]) setErrors({ ...errors, [name]: validateContact(next)[name] })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const found = validateContact(values)
    setErrors(found)
    const [firstInvalid] = Object.keys(found)
    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid].focus()
      return
    }
    // Demo only: nothing is sent or stored
    setValues(emptyValues)
    setDone(true)
  }

  if (done) {
    return (
      <div role="status" className="border border-gold bg-white p-8">
        <h3 className="font-serif text-3xl text-forest">Demo complete</h3>
        <p className="mt-3 leading-relaxed text-muted">
          Your details passed the checks, but this is a demo: no email or message was sent, and
          nothing was saved.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setDone(false)}>
          Write another message
        </Button>
      </div>
    )
  }

  const field = (name) => ({ name, value: values[name], error: errors[name], onChange: handleChange })

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Name" autoComplete="name" {...field('name')} />
        <FormField label="Email" type="email" autoComplete="email" {...field('email')} />
      </div>
      <FormField label="Subject" {...field('subject')} />
      <FormField label="Message" multiline rows={6} {...field('message')} />
      <Button type="submit" className="sm:justify-self-start">
        Check message
      </Button>
    </form>
  )
}

export default ContactForm
