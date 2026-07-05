import { createContext, useContext, useState, useEffect } from 'react'

const TodoContext = createContext()

export function useTodo() {
  return useContext(TodoContext)
}

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  function addTodo({ text, category, dueDate }) {
    const newTodo = {
      id: Date.now(),
      text,
      category: category || 'Personnel',
      dueDate: dueDate || null,
      createdAt: new Date().toISOString(),
      completed: false,
    }
    setTodos([newTodo, ...todos])
  }

  function toggleTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  function editTodo(id, updates) {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, ...updates } : todo))
    )
  }

  function clearCompleted() {
    setTodos(todos.filter((todo) => !todo.completed))
  }

  function deleteAll() {
    setTodos([])
  }

  function reorderTodos(newOrder) {
    setTodos(newOrder)
  }

  const value = {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    deleteAll,
    reorderTodos,
  }

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>
}