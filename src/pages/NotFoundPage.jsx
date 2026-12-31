import Button from '../components/common/Button'
import Container from '../components/common/Container'

function NotFoundPage() {
  return (
    <Container className="py-24 text-center sm:py-32">
      <p className="font-serif text-7xl text-forest">404</p>
      <h1 className="mt-4 font-serif text-4xl text-forest">This path leads nowhere</h1>
      <p className="mt-4 text-muted">The page may have moved, or the address is mistyped.</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button to="/">Back to home</Button>
        <Button to="/rooms" variant="outline">View rooms</Button>
      </div>
    </Container>
  )
}

export default NotFoundPage
