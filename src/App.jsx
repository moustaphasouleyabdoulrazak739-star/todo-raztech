import { TodoProvider, useTodo } from './context/TodoContext'
import { useNotifications } from './hooks/useNotifications'
import TodoForm from './components/TodoForm'
import TodoStats from './components/TodoStats'
import TodoList from './components/TodoList'

function AppContent() {
  const { todos } = useTodo()
  useNotifications(todos)

  return (
    <div className="min-h-screen bg-violet-50 py-10 px-4">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold text-violet-700 text-center mb-8">
          📝 Ma Todo List
        </h1>
        <TodoForm />
        <TodoStats />
        <TodoList />
      </div>
    </div>
  )
}

function App() {
  return (
    <TodoProvider>
      <AppContent />
    </TodoProvider>
  )
}

export default App