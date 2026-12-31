function SectionHeading({ id, title, description }) {
  return (
    <div className="max-w-2xl">
      <h2 id={id} className="font-serif text-4xl font-medium text-forest sm:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-4 leading-relaxed text-muted">{description}</p>}
    </div>
  )
}

export default SectionHeading