import { useState } from 'react'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import { AnimatePresence, motion } from 'framer-motion'
import { useTodo } from '../context/TodoContext'
import TodoItem from './TodoItem'

function TodoList() {
  const { todos, clearCompleted, deleteAll, reorderTodos } = useTodo()
  const [filter, setFilter] = useState('all')
  const [sortAlpha, setSortAlpha] = useState(false)

  let filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  if (sortAlpha) {
    filteredTodos = [...filteredTodos].sort((a, b) =>
      a.text.localeCompare(b.text)
    )
  }

  const remaining = todos.filter((todo) => !todo.completed).length
  const hasCompleted = todos.some((todo) => todo.completed)
  const dragEnabled = !sortAlpha && filter === 'all'

  function handleDeleteAll() {
    if (todos.length === 0) return
    const confirmed = window.confirm(
      'Voulez-vous vraiment supprimer TOUTES les tâches ? Cette action est irréversible.'
    )
    if (confirmed) deleteAll()
  }

  function handleDragEnd(result) {
    if (!result.destination) return

    const items = Array.from(filteredTodos)
    const [moved] = items.splice(result.source.index, 1)
    items.splice(result.destination.index, 0, moved)

    reorderTodos(items)
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
            filter === 'all'
              ? 'bg-violet-600 text-white'
              : 'bg-violet-100 text-violet-700 hover:bg-violet-200'
          }`}
        >
          Toutes
        </button>
        <button
          onClick={() => setFilter('active')}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
            filter === 'active'
              ? 'bg-violet-600 text-white'
              : 'bg-violet-100 text-violet-700 hover:bg-violet-200'
          }`}
        >
          Actives
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
            filter === 'completed'
              ? 'bg-violet-600 text-white'
              : 'bg-violet-100 text-violet-700 hover:bg-violet-200'
          }`}
        >
          Terminées
        </button>
        <button
          onClick={() => setSortAlpha(!sortAlpha)}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
            sortAlpha
              ? 'bg-violet-600 text-white'
              : 'bg-violet-100 text-violet-700 hover:bg-violet-200'
          }`}
        >
          Tri A-Z {sortAlpha ? '✓' : ''}
        </button>
      </div>

      {!dragEnabled && todos.length > 0 && (
        <p className="text-xs text-gray-400 mb-2 italic">
          Glisser-déposer disponible dans "Toutes" sans tri A-Z.
        </p>
      )}

      {filteredTodos.length === 0 ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-gray-400 py-8"
        >
          Aucune tâche à afficher.
        </motion.p>
      ) : dragEnabled ? (
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="todo-list">
            {(provided) => (
              <div ref={provided.innerRef} {...provided.droppableProps}>
                <AnimatePresence>
                  {filteredTodos.map((todo, index) => (
                    <Draggable
                      key={todo.id}
                      draggableId={String(todo.id)}
                      index={index}
                    >
                      {(provided, snapshot) => (
                        <motion.div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          style={{
                            ...provided.draggableProps.style,
                            opacity: snapshot.isDragging ? 0.8 : 1,
                          }}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 50 }}
                          transition={{ duration: 0.2 }}
                        >
                          <TodoItem todo={todo} />
                        </motion.div>
                      )}
                    </Draggable>
                  ))}
                </AnimatePresence>
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      ) : (
        <AnimatePresence>
          {filteredTodos.map((todo) => (
            <motion.div
              key={todo.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.2 }}
              layout
            >
              <TodoItem todo={todo} />
            </motion.div>
          ))}
        </AnimatePresence>
      )}

      {todos.length > 0 && (
        <>
          <p className="text-sm text-gray-500 mt-4 text-center">
            {remaining} tâche{remaining !== 1 ? 's' : ''} restante
            {remaining !== 1 ? 's' : ''}
          </p>
          <div className="flex gap-2 justify-center mt-4">
            {hasCompleted && (
              <button
                onClick={clearCompleted}
                className="text-sm px-3 py-1.5 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
              >
                Effacer les terminées
              </button>
            )}
            <button
              onClick={handleDeleteAll}
              className="text-sm px-3 py-1.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors"
            >
              Supprimer tout
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default TodoList