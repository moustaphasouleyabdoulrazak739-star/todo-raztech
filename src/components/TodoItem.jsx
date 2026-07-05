import { useState } from 'react'
import { useTodo } from '../context/TodoContext'

const categoryColors = {
  Travail: 'bg-blue-100 text-blue-700',
  Personnel: 'bg-violet-100 text-violet-700',
  Études: 'bg-green-100 text-green-700',
}

function getCountdown(dueDate) {
  if (!dueDate) return null

  const now = new Date()
  const due = new Date(dueDate)
  due.setHours(23, 59, 59, 999)

  const diffMs = due - now
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))

  if (diffMs < 0) {
    return { label: 'En retard', color: 'text-red-500' }
  } else if (diffDays === 0) {
    return { label: "Aujourd'hui", color: 'text-orange-500' }
  } else if (diffDays === 1) {
    return { label: 'Demain', color: 'text-orange-400' }
  } else if (diffDays <= 3) {
    return { label: `Dans ${diffDays} jours`, color: 'text-yellow-500' }
  } else {
    return { label: `Dans ${diffDays} jours`, color: 'text-gray-400' }
  }
}

function TodoItem({ todo }) {
  const { toggleTodo, deleteTodo, editTodo } = useTodo()
  const countdown = getCountdown(todo.dueDate)

  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const [editCategory, setEditCategory] = useState(todo.category)
  const [editDueDate, setEditDueDate] = useState(todo.dueDate || '')

  function handleSave() {
    const trimmed = editText.trim()
    if (trimmed === '') return
    editTodo(todo.id, {
      text: trimmed,
      category: editCategory,
      dueDate: editDueDate,
    })
    setIsEditing(false)
  }

  function handleCancel() {
    setEditText(todo.text)
    setEditCategory(todo.category)
    setEditDueDate(todo.dueDate || '')
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <div className="bg-white px-4 py-3 rounded-lg shadow-sm border border-violet-300 mb-2">
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          className="w-full px-3 py-1.5 mb-2 rounded-lg border border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-400"
        />
        <div className="flex gap-2 mb-2">
          <select
            value={editCategory}
            onChange={(e) => setEditCategory(e.target.value)}
            className="flex-1 px-2 py-1.5 rounded-lg border border-violet-300 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
          >
            <option value="Travail">Travail</option>
            <option value="Personnel">Personnel</option>
            <option value="Études">Études</option>
          </select>
          <input
            type="date"
            value={editDueDate}
            onChange={(e) => setEditDueDate(e.target.value)}
            className="flex-1 px-2 py-1.5 rounded-lg border border-violet-300 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
          />
        </div>
        <div className="flex gap-2 justify-end">
          <button
            onClick={handleCancel}
            className="px-3 py-1 rounded-lg text-sm font-medium text-gray-500 hover:bg-gray-100 transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={handleSave}
            className="px-3 py-1 rounded-lg text-sm font-medium bg-violet-600 text-white hover:bg-violet-700 transition-colors"
          >
            Enregistrer
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-between bg-white px-4 py-3 rounded-lg shadow-sm border border-violet-100 mb-2">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          className="w-5 h-5 accent-violet-600 cursor-pointer shrink-0"
        />
        <div className="min-w-0">
          <span
            className={`block truncate text-gray-800 ${
              todo.completed ? 'line-through text-gray-400' : ''
            }`}
          >
            {todo.text}
          </span>
          <div className="flex items-center gap-2 mt-1">
            <span
              className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                categoryColors[todo.category] || categoryColors.Personnel
              }`}
            >
              {todo.category}
            </span>
            {countdown && !todo.completed && (
              <span className={`text-xs font-medium ${countdown.color}`}>
                {countdown.label}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3 ml-3 shrink-0">
        <button
          onClick={() => setIsEditing(true)}
          className="text-violet-500 hover:text-violet-700 font-medium text-sm transition-colors"
        >
          Modifier
        </button>
        <button
          onClick={() => deleteTodo(todo.id)}
          className="text-red-400 hover:text-red-600 font-medium text-sm transition-colors"
        >
          Supprimer
        </button>
      </div>
    </div>
  )
}

export default TodoItem