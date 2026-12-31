// Returns YYYY-MM-DD in the visitor's local time, the format date inputs use
export function toDateValue(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function nextDay(value) {
  const [year, month, day] = value.split('-').map(Number)
  return toDateValue(new Date(year, month - 1, day + 1))
}
