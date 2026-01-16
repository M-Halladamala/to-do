import { useState, useEffect } from 'react'
import '../App.css'

const API_URL = 'http://localhost:5000/api'

interface Todo {
    id: number
    text: string
    completed: boolean
    created_at: string
}

interface TodoAppProps {
    userEmail: string
    token: string
    onLogout: () => void
}

function TodoApp({ userEmail, token, onLogout }: TodoAppProps) {
    const [todos, setTodos] = useState<Todo[]>([])
    const [input, setInput] = useState('')
    const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')
    const [loading, setLoading] = useState(true)

    const headers = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    }

    // Load todos from API on mount
    useEffect(() => {
        fetchTodos()
    }, [])

    const fetchTodos = async () => {
        try {
            setLoading(true)
            const response = await fetch(`${API_URL}/todos`, { headers })

            if (!response.ok) {
                if (response.status === 401) {
                    onLogout()
                }
                return
            }

            const data = await response.json()
            setTodos(data)
        } catch (error) {
            console.error('Failed to fetch todos:', error)
        } finally {
            setLoading(false)
        }
    }

    const addTodo = async (e: React.FormEvent) => {
        e.preventDefault()
        if (input.trim() === '') return

        try {
            const response = await fetch(`${API_URL}/todos`, {
                method: 'POST',
                headers,
                body: JSON.stringify({ text: input.trim() })
            })

            if (!response.ok) throw new Error('Failed to add todo')

            const newTodo = await response.json()
            setTodos([newTodo, ...todos])
            setInput('')
        } catch (error) {
            console.error('Failed to add todo:', error)
        }
    }

    const toggleTodo = async (id: number, completed: boolean) => {
        try {
            const response = await fetch(`${API_URL}/todos/${id}`, {
                method: 'PUT',
                headers,
                body: JSON.stringify({ completed: !completed })
            })

            if (!response.ok) throw new Error('Failed to update todo')

            setTodos(todos.map(todo =>
                todo.id === id ? { ...todo, completed: !completed } : todo
            ))
        } catch (error) {
            console.error('Failed to toggle todo:', error)
        }
    }

    const deleteTodo = async (id: number) => {
        try {
            const response = await fetch(`${API_URL}/todos/${id}`, {
                method: 'DELETE',
                headers
            })

            if (!response.ok) throw new Error('Failed to delete todo')

            setTodos(todos.filter(todo => todo.id !== id))
        } catch (error) {
            console.error('Failed to delete todo:', error)
        }
    }

    const clearCompleted = async () => {
        try {
            const response = await fetch(`${API_URL}/todos/completed/clear`, {
                method: 'DELETE',
                headers
            })

            if (!response.ok) throw new Error('Failed to clear completed')

            setTodos(todos.filter(todo => !todo.completed))
        } catch (error) {
            console.error('Failed to clear completed:', error)
        }
    }

    const filteredTodos = todos.filter(todo => {
        if (filter === 'active') return !todo.completed
        if (filter === 'completed') return todo.completed
        return true
    })

    const activeCount = todos.filter(todo => !todo.completed).length
    const completedCount = todos.filter(todo => todo.completed).length

    return (
        <div className="app">
            <div className="container">
                <div className="header-with-logout">
                    <div>
                        <h1>📝 My To-Do List</h1>
                        <p className="subtitle">Stay organized and get things done</p>
                        <p className="user-email">Logged in as: <strong>{userEmail}</strong></p>
                    </div>
                    <button onClick={onLogout} className="btn btn-logout">
                        Sign Out
                    </button>
                </div>

                <form onSubmit={addTodo} className="input-form">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Add a new task..."
                        className="input-field"
                        autoFocus
                        disabled={loading}
                    />
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        Add
                    </button>
                </form>

                <div className="stats">
                    <div className="stat">
                        <span className="stat-label">Total:</span>
                        <span className="stat-value">{todos.length}</span>
                    </div>
                    <div className="stat">
                        <span className="stat-label">Active:</span>
                        <span className="stat-value">{activeCount}</span>
                    </div>
                    <div className="stat">
                        <span className="stat-label">Completed:</span>
                        <span className="stat-value">{completedCount}</span>
                    </div>
                </div>

                <div className="filters">
                    <button
                        className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                        onClick={() => setFilter('all')}
                        disabled={loading}
                    >
                        All
                    </button>
                    <button
                        className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
                        onClick={() => setFilter('active')}
                        disabled={loading}
                    >
                        Active
                    </button>
                    <button
                        className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                        onClick={() => setFilter('completed')}
                        disabled={loading}
                    >
                        Completed
                    </button>
                </div>

                <div className="todos-container">
                    {loading ? (
                        <div className="empty-state">
                            <p>⏳ Loading your tasks...</p>
                        </div>
                    ) : filteredTodos.length === 0 ? (
                        <div className="empty-state">
                            <p>
                                {todos.length === 0
                                    ? '✨ No tasks yet. Add one to get started!'
                                    : '✨ No tasks to show'}
                            </p>
                        </div>
                    ) : (
                        <ul className="todos-list">
                            {filteredTodos.map(todo => (
                                <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                                    <input
                                        type="checkbox"
                                        checked={todo.completed}
                                        onChange={() => toggleTodo(todo.id, todo.completed)}
                                        className="checkbox"
                                    />
                                    <span className="todo-text">{todo.text}</span>
                                    <button
                                        onClick={() => deleteTodo(todo.id)}
                                        className="btn-delete"
                                        title="Delete"
                                    >
                                        ✕
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {completedCount > 0 && (
                    <div className="footer">
                        <button
                            onClick={clearCompleted}
                            className="btn btn-secondary"
                            disabled={loading}
                        >
                            Clear Completed ({completedCount})
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default TodoApp
