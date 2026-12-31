import { isEmail } from './validators.js'

// Returns an object of error messages; empty when the form is valid
export function validateContact({ name, email, subject, message }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Enter your name (at least 2 characters).'
  if (!isEmail(email))
    errors.email = 'Enter an email address like name@example.com.'
  if (subject.trim().length < 3) errors.subject = 'Enter a subject (at least 3 characters).'
  if (message.trim().length < 10) errors.message = 'Write a message of at least 10 characters.'
  return errors
}
