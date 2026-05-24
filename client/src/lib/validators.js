export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const phoneRegex = /^\+?[\d\s-]{10,15}$/

export function isValidEmail(email) {
  return emailRegex.test(email)
}

export function isValidPhone(phone) {
  return phoneRegex.test(phone)
}

export function isRequired(value) {
  if (typeof value === 'string') return value.trim().length > 0
  return value !== null && value !== undefined
}

export function minLength(length) {
  return (value) => value && value.length >= length
}

export function maxLength(length) {
  return (value) => !value || value.length <= length
}

export function isPositiveNumber(value) {
  return !isNaN(value) && Number(value) >= 0
}

export function validateForm(values, rules) {
  const errors = {}
  for (const [field, fieldRules] of Object.entries(rules)) {
    for (const rule of fieldRules) {
      const error = rule(values[field])
      if (error) {
        errors[field] = error
        break
      }
    }
  }
  return Object.keys(errors).length > 0 ? errors : null
}
