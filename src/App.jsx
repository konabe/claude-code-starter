import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [filter, setFilter] = useState('all')

  // localStorageからTODOを読み込む
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos')
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos))
    }
  }, [])

  // TODOが変更されたらlocalStorageに保存
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (e) => {
    e.preventDefault()
    if (inputValue.trim() === '') return

    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
      createdAt: new Date().toISOString(),
    }

    setTodos([...todos, newTodo])
    setInputValue('')
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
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
        <h1>TODOアプリ</h1>

        <form onSubmit={addTodo} className="todo-form">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="新しいタスクを入力..."
            className="todo-input"
          />
          <button type="submit" className="add-button">追加</button>
        </form>

        <div className="filters">
          <button
            className={filter === 'all' ? 'filter-button active' : 'filter-button'}
            onClick={() => setFilter('all')}
          >
            すべて ({todos.length})
          </button>
          <button
            className={filter === 'active' ? 'filter-button active' : 'filter-button'}
            onClick={() => setFilter('active')}
          >
            未完了 ({activeCount})
          </button>
          <button
            className={filter === 'completed' ? 'filter-button active' : 'filter-button'}
            onClick={() => setFilter('completed')}
          >
            完了済み ({completedCount})
          </button>
        </div>

        <ul className="todo-list">
          {filteredTodos.map(todo => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="todo-checkbox"
              />
              <div className="todo-content">
                <span className="todo-text">{todo.text}</span>
                <span className="todo-date">
                  {new Date(todo.createdAt).toLocaleDateString('ja-JP', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="delete-button"
              >
                削除
              </button>
            </li>
          ))}
        </ul>

        {filteredTodos.length === 0 && (
          <p className="empty-message">
            {filter === 'all' && 'タスクがありません'}
            {filter === 'active' && '未完了のタスクはありません'}
            {filter === 'completed' && '完了済みのタスクはありません'}
          </p>
        )}

        {completedCount > 0 && (
          <button onClick={clearCompleted} className="clear-button">
            完了済みを削除
          </button>
        )}
      </div>
    </div>
  )
}

export default App
