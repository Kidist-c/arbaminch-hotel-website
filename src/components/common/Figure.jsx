function Figure({ src, alt, className = '' }) {
  return (
    <figure className={className}>
      <img src={src} alt={alt} loading="lazy" className="aspect-3/2 w-full object-cover" />
      <figcaption className="mt-3 text-xs text-muted">Illustrative image for a concept hotel.</figcaption>
    </figure>
  )
}

export default Figure
