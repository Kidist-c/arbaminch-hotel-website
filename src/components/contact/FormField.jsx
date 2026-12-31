function FormField({ label, name, error, multiline, ...props }) {
  const Control = multiline ? 'textarea' : 'input'
  const errorId = `${name}-error`

  return (
    <div className="min-w-0">
      <label htmlFor={name} className="text-sm font-semibold">
        {label}
      </label>
      <Control
        id={name}
        name={name}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`mt-2 block w-full border bg-white px-3 py-3 text-base ${error ? 'border-red-700' : 'border-line'}`}
        {...props}
      />
      {error && (
        <p id={errorId} className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
