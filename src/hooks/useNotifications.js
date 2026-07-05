import { useEffect, useRef } from 'react'

export function useNotifications(todos) {
  const notifiedRef = useRef(new Set())

  useEffect(() => {
    if (!('Notification' in window)) return

    if (Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }, [])

  useEffect(() => {
    if (!('Notification' in window)) return
    if (Notification.permission !== 'granted') return

    function checkDueDates() {
      const now = new Date()

      todos.forEach((todo) => {
        if (todo.completed || !todo.dueDate) return
        if (notifiedRef.current.has(todo.id)) return

        const due = new Date(todo.dueDate)
        due.setHours(23, 59, 59, 999)
        const diffMs = due - now
        const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))

        if (diffDays === 0 || diffDays === 1) {
          const label = diffDays === 0 ? "aujourd'hui" : 'demain'
          new Notification('📝 Rappel de tâche', {
            body: `"${todo.text}" est à faire ${label} (${todo.category})`,
            icon: '/vite.svg',
          })
          notifiedRef.current.add(todo.id)
        }
      })
    }

    checkDueDates()
    const interval = setInterval(checkDueDates, 60 * 1000)

    return () => clearInterval(interval)
  }, [todos])
}