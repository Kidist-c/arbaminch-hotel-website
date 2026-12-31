function FormField({ label, name, error, multiline, as, ...props }) {
  const Control = as ?? (multiline ? 'textarea' : 'input')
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
        className={`mt-2 block min-h-12 w-full min-w-0 rounded-lg border bg-white px-3 py-3 text-base ${error ? 'border-red-700' : 'border-line'}`}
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
