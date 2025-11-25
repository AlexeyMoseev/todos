export const validateText = (
  text: string,
  options: {
    required?: boolean
    minLength?: number
    maxLength?: number
    fieldName?: string
  } = {}
): string => {
  const { required = true, minLength, maxLength, fieldName = 'Поле' } = options

  if (required && !text.trim()) {
    return `${fieldName} не может быть пустым`
  }

  if (minLength && text.length < minLength) {
    return `${fieldName} должно содержать минимум ${minLength} символов`
  }

  if (maxLength && text.length > maxLength) {
    return `${fieldName} не может превышать ${maxLength} символов`
  }

  return ''
}
