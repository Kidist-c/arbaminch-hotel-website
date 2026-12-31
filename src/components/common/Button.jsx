import { Link } from 'react-router'

const variants = {
  primary: 'bg-forest text-white hover:bg-charcoal',
  outline: 'border border-forest text-forest hover:bg-forest hover:text-white',
}

function Button({ to, variant = 'primary', className = '', children, ...props }) {
  const classes = `inline-block rounded-full px-8 py-4 text-center text-sm font-semibold transition active:scale-95 ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button