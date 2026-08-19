import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
    const [input, setInput] = useState('')

      function addTask() {
          if (input.trim() === '') return
              setTasks([...tasks, { id: Date.now(), text: input, done: false }])
                  setInput('')
                    }

                      function toggleTask(id) {
                          setTasks(
                                tasks.map((task) =>
                                        task.id === id ? { ...task, done: !task.done } : task
                                              )
                                                  )
                                                    }

                                                      function deleteTask(id) {
                                                          setTasks(tasks.filter((task) => task.id !== id))
                                                            }

                                                              function clearCompleted() {
                                                                  setTasks(tasks.filter((task) => !task.done))
                                                                    }

                                                                      return (
                                                                          <div className="app">
                                                                                <h1>My To-Do List</h1>
                                                                                      <p>{tasks.filter((task) => !task.done).length} tasks remaining</p>
                                                                                            <button onClick={clearCompleted}>Clear Completed</button>
                                                                                                  <div className="input-row">
                                                                                                          <input
                                                                                                                    type="text"
                                                                                                                              value={input}
                                                                                                                                        onChange={(e) => setInput(e.target.value)}
                                                                                                                                                  placeholder="Add a new task"
                                                                                                                                                            onKeyDown={(e) => e.key === 'Enter' && addTask()}
                                                                                                                                                                    />
                                                                                                                                                                            <button onClick={addTask}>Add</button>
                                                                                                                                                                                  </div>
                                                                                                                                                                                        {tasks.length === 0 && <p>No tasks yet — add one above!</p>}
                                                                                                                                                                                              <ul>
                                                                                                                                                                                                      {tasks.map((task) => (
                                                                                                                                                                                                                <li key={task.id}>
                                                                                                                                                                                                                            <span
                                                                                                                                                                                                                                          onClick={() => toggleTask(task.id)}
                                                                                                                                                                                                                                                        style={{
                                                                                                                                                                                                                                                                        textDecoration: task.done ? 'line-through' : 'none',
                                                                                                                                                                                                                                                                                        cursor: 'pointer',
                                                                                                                                                                                                                                                                                                      }}
                                                                                                                                                                                                                                                                                                                  >
                                                                                                                                                                                                                                                                                                                                {task.text}
                                                                                                                                                                                                                                                                                                                                            </span>
                                                                                                                                                                                                                                                                                                                                                        <button onClick={() => deleteTask(task.id)}>Delete</button>
                                                                                                                                                                                                                                                                                                                                                                  </li>
                                                                                                                                                                                                                                                                                                                                                                          ))}
                                                                                                                                                                                                                                                                                                                                                                                </ul>
                                                                                                                                                                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                                                                                                                                                                      )
                                                                                                                                                                                                                                                                                                                                                                                      }

                                                                                                                                                                                                                                                                                                                                                                                      export default App
                                                                                                                                                                                                                                                                                                                                                