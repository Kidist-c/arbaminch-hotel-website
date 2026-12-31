import ContactForm from '../components/contact/ContactForm'
import Container from '../components/common/Container'
import Figure from '../components/common/Figure'
import PageIntro from '../components/common/PageIntro'
import SectionHeading from '../components/common/SectionHeading'
import { contactDetails, whatsAppUrl } from '../data/contact'

function ContactPage() {
  return (
    <>
      <PageIntro
        title="Contact"
        description="Questions about rooms, dining or planning a visit? This page shows how a guest would get in touch with our concept hotel."
      />
      <Container className="grid gap-14 py-16 sm:py-24 lg:grid-cols-12 lg:gap-20">
        <section aria-labelledby="details-title" className="lg:col-span-5">
          <SectionHeading id="details-title" title="Where to find us" />
          <p className="mt-4 text-sm leading-relaxed text-muted">
            The contact details below are placeholders, and there is no real hotel address.
          </p>
          <dl className="mt-6">
            {contactDetails.map(({ label, value }) => (
              <div key={label} className="border-b border-line py-4">
                <dt className="font-serif text-xl font-semibold text-forest">{label}</dt>
                <dd className="mt-1 text-sm break-words">{value}</dd>
              </div>
            ))}
          </dl>
          {whatsAppUrl && (
            <a href={whatsAppUrl} target="_blank" rel="noreferrer" className="mt-6 inline-block py-2 font-semibold text-forest underline">
              Message us on WhatsApp (opens in a new tab)
            </a>
          )}
          <Figure className="mt-10" src="/images/lake-experience.png" alt="Small boat crossing a lake below a green mountain" />
        </section>

        <section aria-labelledby="form-title" className="lg:col-span-7">
          <SectionHeading id="form-title" title="Send a message" description="This form is a demo. Nothing you type leaves your browser." />
          <div className="mt-8">
            <ContactForm />
          </div>
        </section>
      </Container>
    </>
  )
}

export default ContactPage
