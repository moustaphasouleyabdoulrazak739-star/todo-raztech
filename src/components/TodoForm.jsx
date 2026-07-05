import { useState } from 'react'
import { useTodo } from '../context/TodoContext'

function TodoForm() {
  const [text, setText] = useState('')
  const [category, setCategory] = useState('Personnel')
  const [dueDate, setDueDate] = useState('')
  const [error, setError] = useState('')
  const { addTodo, todos } = useTodo()

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = text.trim()

    if (trimmed === '') {
      setError('La tâche ne peut pas être vide.')
      return
    }

    const isDuplicate = todos.some(
      (todo) => todo.text.toLowerCase() === trimmed.toLowerCase()
    )
    if (isDuplicate) {
      setError('Cette tâche existe déjà.')
      return
    }

    addTodo({ text: trimmed, category, dueDate })
    setText('')
    setDueDate('')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2 mb-2">
        <input
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            if (error) setError('')
          }}
          placeholder="Ajouter une nouvelle tâche..."
          className="flex-1 px-4 py-2 rounded-lg border border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-400"
        />
        <button
          type="submit"
          className="bg-violet-600 hover:bg-violet-700 text-white px-5 py-2 rounded-lg font-medium transition-colors"
        >
          Ajouter
        </button>
      </div>

      <div className="flex gap-2">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="flex-1 px-3 py-2 rounded-lg border border-violet-300 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
        >
          <option value="Travail">Travail</option>
          <option value="Personnel">Personnel</option>
          <option value="Études">Études</option>
        </select>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="flex-1 px-3 py-2 rounded-lg border border-violet-300 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
        />
      </div>

      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
    </form>
  )
}

export default TodoForm