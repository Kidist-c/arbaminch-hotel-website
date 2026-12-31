import Container from '../components/common/Container'

function PlaceholderPage({ title }) {
  return (
    <Container className="py-24">
      <h1 className="font-serif text-5xl text-forest">{title}</h1>
      <p className="mt-4 text-muted">This page will be built in a later phase.</p>
    </Container>
  )
}

export default PlaceholderPage