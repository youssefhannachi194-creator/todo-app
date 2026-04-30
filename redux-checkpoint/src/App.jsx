import React from 'react'
import NavBar from './components/NavBar'
import TodoList from './components/TodoList'
import "bootstrap/dist/css/bootstrap.min.css";
const App = () => {
  return (
    <div>
      <NavBar />
      <h1 className='text-center py-2'>Task Manager</h1>
      <TodoList />
    </div>
  )
}

export default App