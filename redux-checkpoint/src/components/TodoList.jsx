import React from 'react'
import { useSelector } from 'react-redux'
import TodoModel from './TodoModel'
import AddTask from './AddTask'
import FilterTasks from './FilterTasks'
import Score from './Score'

const TodoList = () => {
  const tasks = useSelector((state) => state.taskList);
  return (
    <div className="container border border-dark-subtle rounded p-3 bg-light">
      <div className="d-flex justify-content-between">
       <AddTask />
        <FilterTasks />
      </div>
      <div className="d-flex justify-content-center">
        <Score />
      </div>
      <div className='d-flex flex-column gap-3 my-3' >
        {tasks.map((task) => (
          <TodoModel task={task} key={task.id} />
        ))}
      </div>
    </div>
  );
}

export default TodoList