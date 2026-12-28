export function exportCsv(items) {
  const rows = items.map(item => `${item.id},${item.firstName},${item.age},${item.role}`)
  const csv = ['ID,Inspector,Score,Status', ...rows].join('\n')

  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
  link.download = 'inspections.csv'
  link.click()
  URL.revokeObjectURL(link.href)
}
