import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App Component - TODO Application', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear()
    vi.clearAllMocks()
  })

  afterEach(() => {
    localStorage.clear()
  })

  describe('Initial State', () => {
    it('renders the title', () => {
      render(<App />)
      expect(screen.getByText('TODOアプリ')).toBeInTheDocument()
    })

    it('displays empty state message when no todos exist', () => {
      render(<App />)
      expect(screen.getByText('タスクがありません')).toBeInTheDocument()
    })

    it('renders filter buttons with correct initial counts', () => {
      render(<App />)
      expect(screen.getByText('すべて (0)')).toBeInTheDocument()
      expect(screen.getByText('未完了 (0)')).toBeInTheDocument()
      expect(screen.getByText('完了済み (0)')).toBeInTheDocument()
    })

    it('renders input field and add button', () => {
      render(<App />)
      expect(screen.getByPlaceholderText('新しいタスクを入力...')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: '追加' })).toBeInTheDocument()
    })

    it('does not render clear button when no completed todos exist', () => {
      render(<App />)
      expect(screen.queryByRole('button', { name: '完了済みを削除' })).not.toBeInTheDocument()
    })
  })

  describe('Adding Todos', () => {
    it('adds a new todo when form is submitted', async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      const addButton = screen.getByRole('button', { name: '追加' })

      await user.type(input, 'Learn React')
      await user.click(addButton)

      expect(screen.getByText('Learn React')).toBeInTheDocument()
      expect(input).toHaveValue('')
    })

    it('updates filter counts after adding a todo', async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      await user.type(input, 'Test Task')
      await user.click(screen.getByRole('button', { name: '追加' }))

      expect(screen.getByText('すべて (1)')).toBeInTheDocument()
      expect(screen.getByText('未完了 (1)')).toBeInTheDocument()
      expect(screen.getByText('完了済み (0)')).toBeInTheDocument()
    })

    it('does not add todo with empty input', async () => {
      const user = userEvent.setup()
      render(<App />)

      await user.click(screen.getByRole('button', { name: '追加' }))

      expect(screen.getByText('タスクがありません')).toBeInTheDocument()
    })

    it('does not add todo with only whitespace', async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      await user.type(input, '   ')
      await user.click(screen.getByRole('button', { name: '追加' }))

      expect(screen.getByText('タスクがありません')).toBeInTheDocument()
    })

    it('clears input field after adding todo', async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      await user.type(input, 'New Task')
      await user.click(screen.getByRole('button', { name: '追加' }))

      expect(input).toHaveValue('')
    })

    it('adds multiple todos', async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      const addButton = screen.getByRole('button', { name: '追加' })

      await user.type(input, 'Task 1')
      await user.click(addButton)
      await user.type(input, 'Task 2')
      await user.click(addButton)
      await user.type(input, 'Task 3')
      await user.click(addButton)

      expect(screen.getByText('Task 1')).toBeInTheDocument()
      expect(screen.getByText('Task 2')).toBeInTheDocument()
      expect(screen.getByText('Task 3')).toBeInTheDocument()
      expect(screen.getByText('すべて (3)')).toBeInTheDocument()
    })
  })

  describe('Toggling Todo Completion', () => {
    it('marks todo as completed when checkbox is clicked', async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      await user.type(input, 'Complete this task')
      await user.click(screen.getByRole('button', { name: '追加' }))

      const checkbox = screen.getByRole('checkbox')
      await user.click(checkbox)

      const todoText = screen.getByText('Complete this task')
      expect(todoText).toHaveClass('todo-text')
      expect(todoText.parentElement).toHaveClass('completed')
    })

    it('updates filter counts when todo is completed', async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      await user.type(input, 'Task to complete')
      await user.click(screen.getByRole('button', { name: '追加' }))

      await user.click(screen.getByRole('checkbox'))

      expect(screen.getByText('未完了 (0)')).toBeInTheDocument()
      expect(screen.getByText('完了済み (1)')).toBeInTheDocument()
    })

    it('toggles todo completion status', async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      await user.type(input, 'Toggle task')
      await user.click(screen.getByRole('button', { name: '追加' }))

      const checkbox = screen.getByRole('checkbox')

      await user.click(checkbox)
      expect(screen.getByText('未完了 (0)')).toBeInTheDocument()

      await user.click(checkbox)
      expect(screen.getByText('未完了 (1)')).toBeInTheDocument()
    })
  })

  describe('Deleting Todos', () => {
    it('deletes a todo when delete button is clicked', async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      await user.type(input, 'Delete me')
      await user.click(screen.getByRole('button', { name: '追加' }))

      const deleteButton = screen.getByRole('button', { name: '削除' })
      await user.click(deleteButton)

      expect(screen.queryByText('Delete me')).not.toBeInTheDocument()
      expect(screen.getByText('タスクがありません')).toBeInTheDocument()
    })

    it('updates counts after deleting a todo', async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      await user.type(input, 'Task 1')
      await user.click(screen.getByRole('button', { name: '追加' }))
      await user.type(input, 'Task 2')
      await user.click(screen.getByRole('button', { name: '追加' }))

      const deleteButtons = screen.getAllByRole('button', { name: '削除' })
      await user.click(deleteButtons[0])

      expect(screen.getByText('すべて (1)')).toBeInTheDocument()
      expect(screen.getByText('未完了 (1)')).toBeInTheDocument()
    })

    it('deletes only the clicked todo when multiple todos exist', async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      const addButton = screen.getByRole('button', { name: '追加' })

      await user.type(input, 'Keep this')
      await user.click(addButton)
      await user.type(input, 'Delete this')
      await user.click(addButton)

      const deleteButtons = screen.getAllByRole('button', { name: '削除' })
      await user.click(deleteButtons[1])

      expect(screen.getByText('Keep this')).toBeInTheDocument()
      expect(screen.queryByText('Delete this')).not.toBeInTheDocument()
    })
  })

  describe('Filter Functionality', () => {
    beforeEach(async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      const addButton = screen.getByRole('button', { name: '追加' })

      await user.type(input, 'Active Task 1')
      await user.click(addButton)
      await user.type(input, 'Active Task 2')
      await user.click(addButton)
      await user.type(input, 'Completed Task')
      await user.click(addButton)

      const checkboxes = screen.getAllByRole('checkbox')
      await user.click(checkboxes[2])
    })

    it('shows all todos when "all" filter is active', async () => {
      const allButton = screen.getAllByRole('button').find(btn => btn.textContent.includes('すべて'))
      expect(allButton?.textContent).toContain('(3)')
      expect(screen.getByText('Active Task 1')).toBeInTheDocument()
      expect(screen.getByText('Active Task 2')).toBeInTheDocument()
      expect(screen.getByText('Completed Task')).toBeInTheDocument()
    })

    it('shows only active todos when "active" filter is clicked', async () => {
      const user = userEvent.setup()
      const buttons = screen.getAllByRole('button')
      const activeButton = buttons.find(btn => btn.textContent.includes('未完了') && btn.textContent.includes('('))

      await user.click(activeButton)

      expect(screen.getByText('Active Task 1')).toBeInTheDocument()
      expect(screen.getByText('Active Task 2')).toBeInTheDocument()
      expect(screen.queryByText('Completed Task')).not.toBeInTheDocument()
    })

    it('shows only completed todos when "completed" filter is clicked', async () => {
      const user = userEvent.setup()
      const buttons = screen.getAllByRole('button')
      const completedButton = buttons.find(btn => btn.textContent.includes('完了済み') && btn.textContent.includes('('))

      await user.click(completedButton)

      expect(screen.queryByText('Active Task 1')).not.toBeInTheDocument()
      expect(screen.queryByText('Active Task 2')).not.toBeInTheDocument()
      expect(screen.getByText('Completed Task')).toBeInTheDocument()
    })

    it('displays appropriate empty message for active filter', async () => {
      const user = userEvent.setup()
      const buttons = screen.getAllByRole('button')
      const activeButton = buttons.find(btn => btn.textContent.includes('未完了') && btn.textContent.includes('('))

      const checkboxes = screen.getAllByRole('checkbox')
      await user.click(checkboxes[0])
      await user.click(checkboxes[1])

      await user.click(activeButton)

      expect(screen.getByText('未完了のタスクはありません')).toBeInTheDocument()
    })

    it('displays appropriate empty message for completed filter', async () => {
      const user = userEvent.setup()
      const buttons = screen.getAllByRole('button')
      const completedButton = buttons.find(btn => btn.textContent.includes('完了済み') && btn.textContent.includes('('))

      const deleteButtons = screen.getAllByRole('button').filter(btn => btn.textContent === '削除')
      await user.click(deleteButtons[2])

      await user.click(completedButton)

      expect(screen.getByText('完了済みのタスクはありません')).toBeInTheDocument()
    })

    it('highlights active filter button', async () => {
      const user = userEvent.setup()
      const buttons = screen.getAllByRole('button')
      const activeButton = buttons.find(btn => btn.textContent.includes('未完了') && btn.textContent.includes('('))

      await user.click(activeButton)

      expect(activeButton).toHaveClass('active')
    })
  })

  describe('Clear Completed Todos', () => {
    it('displays clear button when completed todos exist', async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      await user.type(input, 'Task to complete')
      await user.click(screen.getByRole('button', { name: '追加' }))

      await user.click(screen.getByRole('checkbox'))

      expect(screen.getByRole('button', { name: '完了済みを削除' })).toBeInTheDocument()
    })

    it('does not display clear button when no completed todos exist', () => {
      render(<App />)
      expect(screen.queryByRole('button', { name: '完了済みを削除' })).not.toBeInTheDocument()
    })

    it('removes all completed todos when clear button is clicked', async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      const addButton = screen.getByRole('button', { name: '追加' })

      await user.type(input, 'Task 1')
      await user.click(addButton)
      await user.type(input, 'Task 2')
      await user.click(addButton)
      await user.type(input, 'Task 3')
      await user.click(addButton)

      const checkboxes = screen.getAllByRole('checkbox')
      await user.click(checkboxes[0])
      await user.click(checkboxes[1])

      const clearButton = screen.getByRole('button', { name: '完了済みを削除' })
      await user.click(clearButton)

      expect(screen.getByText('Task 3')).toBeInTheDocument()
      expect(screen.queryByText('Task 1')).not.toBeInTheDocument()
      expect(screen.queryByText('Task 2')).not.toBeInTheDocument()
    })

    it('updates filter counts after clearing completed todos', async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      const addButton = screen.getByRole('button', { name: '追加' })

      await user.type(input, 'Task 1')
      await user.click(addButton)
      await user.type(input, 'Task 2')
      await user.click(addButton)

      const checkboxes = screen.getAllByRole('checkbox')
      await user.click(checkboxes[0])

      await user.click(screen.getByRole('button', { name: '完了済みを削除' }))

      expect(screen.getByText('すべて (1)')).toBeInTheDocument()
      expect(screen.getByText('完了済み (0)')).toBeInTheDocument()
    })

    it('hides clear button after clearing all completed todos', async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      await user.type(input, 'Task to complete')
      await user.click(screen.getByRole('button', { name: '追加' }))

      await user.click(screen.getByRole('checkbox'))
      await user.click(screen.getByRole('button', { name: '完了済みを削除' }))

      expect(screen.queryByRole('button', { name: '完了済みを削除' })).not.toBeInTheDocument()
    })
  })

  describe('Local Storage Persistence', () => {
    it('saves todos to localStorage when added', async () => {
      const user = userEvent.setup()
      const { unmount } = render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      await user.type(input, 'Persistent Task')
      await user.click(screen.getByRole('button', { name: '追加' }))

      const savedTodos = JSON.parse(localStorage.getItem('todos'))
      expect(savedTodos).toHaveLength(1)
      expect(savedTodos[0].text).toBe('Persistent Task')
      expect(savedTodos[0].completed).toBe(false)

      unmount()
    })

    it('loads todos from localStorage on mount', async () => {
      const mockTodos = [
        {
          id: 1,
          text: 'Loaded Task 1',
          completed: false,
          createdAt: new Date().toISOString(),
        },
        {
          id: 2,
          text: 'Loaded Task 2',
          completed: true,
          createdAt: new Date().toISOString(),
        },
      ]

      localStorage.setItem('todos', JSON.stringify(mockTodos))
      render(<App />)

      expect(screen.getByText('Loaded Task 1')).toBeInTheDocument()
      expect(screen.getByText('Loaded Task 2')).toBeInTheDocument()
      expect(screen.getByText('すべて (2)')).toBeInTheDocument()
      expect(screen.getByText('未完了 (1)')).toBeInTheDocument()
      expect(screen.getByText('完了済み (1)')).toBeInTheDocument()
    })

    it('updates localStorage when todo is completed', async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      await user.type(input, 'Complete and save')
      await user.click(screen.getByRole('button', { name: '追加' }))

      await user.click(screen.getByRole('checkbox'))

      const savedTodos = JSON.parse(localStorage.getItem('todos'))
      expect(savedTodos[0].completed).toBe(true)
    })

    it('updates localStorage when todo is deleted', async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      const addButton = screen.getByRole('button', { name: '追加' })

      await user.type(input, 'Task 1')
      await user.click(addButton)
      await user.type(input, 'Task 2')
      await user.click(addButton)

      const deleteButtons = screen.getAllByRole('button', { name: '削除' })
      await user.click(deleteButtons[0])

      const savedTodos = JSON.parse(localStorage.getItem('todos'))
      expect(savedTodos).toHaveLength(1)
      expect(savedTodos[0].text).toBe('Task 2')
    })

    it('updates localStorage when completed todos are cleared', async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      const addButton = screen.getByRole('button', { name: '追加' })

      await user.type(input, 'Active Task')
      await user.click(addButton)
      await user.type(input, 'Completed Task')
      await user.click(addButton)

      const checkboxes = screen.getAllByRole('checkbox')
      await user.click(checkboxes[1])

      await user.click(screen.getByRole('button', { name: '完了済みを削除' }))

      const savedTodos = JSON.parse(localStorage.getItem('todos'))
      expect(savedTodos).toHaveLength(1)
      expect(savedTodos[0].text).toBe('Active Task')
      expect(savedTodos[0].completed).toBe(false)
    })

    it('preserves completed state when loading from localStorage', async () => {
      const mockTodos = [
        {
          id: 1,
          text: 'Completed on Load',
          completed: true,
          createdAt: new Date().toISOString(),
        },
      ]

      localStorage.setItem('todos', JSON.stringify(mockTodos))
      render(<App />)

      const todoElement = screen.getByText('Completed on Load')
      expect(todoElement.parentElement).toHaveClass('completed')
    })
  })

  describe('Todo Item Properties', () => {
    it('creates todo with correct properties', async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      await user.type(input, 'Test Todo')
      await user.click(screen.getByRole('button', { name: '追加' }))

      const savedTodos = JSON.parse(localStorage.getItem('todos'))
      const todo = savedTodos[0]

      expect(todo).toHaveProperty('id')
      expect(todo).toHaveProperty('text', 'Test Todo')
      expect(todo).toHaveProperty('completed', false)
      expect(todo).toHaveProperty('createdAt')
      expect(typeof todo.id).toBe('number')
      expect(typeof todo.createdAt).toBe('string')
    })

    it('assigns unique IDs to todos', async () => {
      const user = userEvent.setup()
      render(<App />)

      const input = screen.getByPlaceholderText('新しいタスクを入力...')
      const addButton = screen.getByRole('button', { name: '追加' })

      await user.type(input, 'Todo 1')
      await user.click(addButton)
      await user.type(input, 'Todo 2')
      await user.click(addButton)

      const savedTodos = JSON.parse(localStorage.getItem('todos'))
      expect(savedTodos[0].id).not.toBe(savedTodos[1].id)
    })
  })
})
