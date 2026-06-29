import React, { useState, useEffect } from 'react'

function Todolist() {

  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })

  const [input, setInput] = useState("")
  const [error, setError] = useState("")
  const [editIndex, setEditIndex] = useState(null)

  // Save todos in localStorage
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  // Add OR Update Todo
  const addTodo = (e) => {
    e.preventDefault()

    if (input.trim() === "") {
      setError("Please enter something")
      return
    }

    // Edit Todo
    if (editIndex !== null) {
      const updatedTodos = [...todos]
      updatedTodos[editIndex] = input

      setTodos(updatedTodos)
      setEditIndex(null)
    }

    // Add Todo
    else {
      setTodos([...todos, input])
    }

    setInput("")
    setError("")
  }

  // Delete Todo
  const deleteTodo = (index) => {
    const filteredTodos = todos.filter((_, i) => i !== index)
    setTodos(filteredTodos)
  }

  // Edit Todo
  const editTodo = (index) => {
    setInput(todos[index])
    setEditIndex(index)
  }

  return (

    <div className='h-screen flex flex-col items-center pt-20'>

      <h1 className='text-3xl md:text-5xl font-extrabold underline'>
        Todo List
      </h1>

      {/* Form */}
      <form
        onSubmit={addTodo}
        className='mt-8 flex gap-2'
      >

        <input
          type='text'
          placeholder='Enter todo'
          value={input}
          onChange={(e) => {
            setInput(e.target.value)
            setError("")
          }}
          className='border border-gray-400 p-2 rounded w-64 outline-none'
        />

        <button
          type='submit'
          className='bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600'
        >
          {editIndex !== null ? "Update" : "Add"}
        </button>

      </form>

      {/* Error */}
      {error && (
        <p className='text-red-500 mt-2'>
          {error}
        </p>
      )}

      {/* Todo List */}
      <ul className='mt-8 w-80'>

        {todos.map((todo, index) => (

          <li
            key={index}
            className='flex justify-between items-center border p-3 rounded mb-3'
          >

            <span>{todo}</span>

            <div className='flex gap-3'>

              <button
                onClick={() => editTodo(index)}
                className='bg-blue-500 text-white px-3 py-1 rounded'
              >
                Edit
              </button>

              <button
                onClick={() => deleteTodo(index)}
                className='bg-red-500 text-white px-3 py-1 rounded'
              >
                Delete
              </button>

            </div>

          </li>

        ))}

      </ul>

    </div>
  )
}

export default Todolist