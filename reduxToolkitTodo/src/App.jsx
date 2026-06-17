// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import AddTodo from './components/AddTodos'
// import Todos from './components/Todos'


// function App() {

//   return (
//     <>
//       <h1>redux toolkit</h1>
//       <AddTodo/>
//       <Todos/>
//     </>
//   )
// }

// export default App


import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo, updateTodo } from './features/todo/todoSlice'
import Todos from './components/Todos'

function App() {
  const [input, setInput] = useState('')
  const [editingId, setEditingId] = useState(null)
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingId) {
      dispatch(updateTodo({ id: editingId, text: input }))
      setEditingId(null)
    } else {
      if (input.trim() !== '') {
        dispatch(addTodo(input))
      }
    }
    setInput('')
  }

  // Called from Todos.jsx when edit button is clicked
  const handleEdit = (todo) => {
    setInput(todo.text)
    setEditingId(todo.id)
  }

  return (
    <div className="max-w-md mx-auto mt-10">
      <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add or update todo"
          className="flex-1 px-3 py-2 border rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {editingId ? 'Update Todo' : 'Add Todo'}
        </button>
      </form>
      <Todos onEdit={handleEdit} />
    </div>
  )
}

export default App