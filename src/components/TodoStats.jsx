import { useTodo } from '../context/TodoContext'
import { exportToCSV, exportToPDF } from '../utils/exportTodos'

function TodoStats() {
  const { todos } = useTodo()

  const total = todos.length
  const completed = todos.filter((todo) => todo.completed).length
  const active = total - completed
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100)

  return (
    <div className="bg-white rounded-lg shadow-sm border border-violet-100 px-4 py-3 mb-6">
      <div className="flex justify-between text-sm text-gray-600 mb-2">
        <span>Total : <strong className="text-gray-800">{total}</strong></span>
        <span>En cours : <strong className="text-orange-500">{active}</strong></span>
        <span>Terminées : <strong className="text-green-600">{completed}</strong></span>
      </div>
      <div className="w-full bg-violet-100 rounded-full h-2.5 overflow-hidden">
        <div
          className="bg-violet-600 h-2.5 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="text-xs text-gray-400 mt-1 text-right mb-2">{percent}% terminé</p>

      {total > 0 && (
        <div className="flex gap-2 justify-center pt-2 border-t border-violet-50">
          <button
            onClick={() => exportToCSV(todos)}
            className="text-xs px-3 py-1.5 rounded-lg bg-violet-50 text-violet-600 hover:bg-violet-100 transition-colors font-medium"
          >
            📄 Export CSV
          </button>
          <button
            onClick={() => exportToPDF(todos)}
            className="text-xs px-3 py-1.5 rounded-lg bg-violet-50 text-violet-600 hover:bg-violet-100 transition-colors font-medium"
          >
            📕 Export PDF
          </button>
        </div>
      )}
    </div>
  )
}

export default TodoStats