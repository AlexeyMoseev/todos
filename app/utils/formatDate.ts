export const formatDate = (timestamp: number): string => {
  const date = new Date(timestamp)
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(date)
}
