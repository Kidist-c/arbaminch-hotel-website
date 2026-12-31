import Container from './Container'

function PageIntro({ title, description }) {
  return (
    <Container className="pt-16 sm:pt-24">
      <h1 className="font-serif text-5xl font-medium text-forest sm:text-6xl">{title}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">{description}</p>
    </Container>
  )
}

export default PageIntro
