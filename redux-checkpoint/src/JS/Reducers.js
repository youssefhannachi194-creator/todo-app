import { DELETE_TASK, DONE_TASK } from "./ActionTypes";


const initialState = {
  taskList: [
    {
      id: Math.random(),
      title: "8 AM",
      description: "Go to GYM",
      isDone: false,
    },
    {
      id: Math.random(),
      title: "10 AM",
      description: "Go to School",
      isDone: true,
    },
    {
      id: Math.random(),
      title: "Task 3",
      description: "Desc 3",
      isDone: false,
    },
  ],
};

export const todoReducer = (state=initialState, {type,payload}) => {
switch (type) {
    case DONE_TASK:
        return {
          ...state, taskList: state.taskList.map(task => task.id === payload ? {...task, isDone: !task.isDone} : task)
        }
        
    case DELETE_TASK:
      return {
        ...state, taskList: state.taskList.filter(task=> task.id !==payload)
      }

    default:
        return state
}
}

    
