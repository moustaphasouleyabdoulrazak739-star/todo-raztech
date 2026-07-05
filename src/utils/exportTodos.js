import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

function formatDate(dateStr) {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('fr-FR')
}

export function exportToCSV(todos) {
  const headers = ['Tâche', 'Catégorie', 'Échéance', 'Statut', 'Créée le']
  const rows = todos.map((todo) => [
    todo.text,
    todo.category,
    formatDate(todo.dueDate),
    todo.completed ? 'Terminée' : 'En cours',
    formatDate(todo.createdAt),
  ])

  const csvContent = [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n')

  const blob = new Blob(['\uFEFF' + csvContent], {
    type: 'text/csv;charset=utf-8;',
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `todos_${new Date().toISOString().slice(0, 10)}.csv`
  link.click()
  URL.revokeObjectURL(url)
}

export function exportToPDF(todos) {
  const doc = new jsPDF()

  doc.setFontSize(16)
  doc.text('Ma Todo List - Raz-Tech', 14, 15)
  doc.setFontSize(10)
  doc.text(`Exporté le ${new Date().toLocaleDateString('fr-FR')}`, 14, 22)

  const rows = todos.map((todo) => [
    todo.text,
    todo.category,
    formatDate(todo.dueDate),
    todo.completed ? 'Terminée' : 'En cours',
  ])

  autoTable(doc, {
    startY: 28,
    head: [['Tâche', 'Catégorie', 'Échéance', 'Statut']],
    body: rows,
    headStyles: { fillColor: [124, 58, 237] },
    styles: { fontSize: 9 },
  })

  doc.save(`todos_${new Date().toISOString().slice(0, 10)}.pdf`)
}