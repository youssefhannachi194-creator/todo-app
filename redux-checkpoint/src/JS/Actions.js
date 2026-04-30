
import { DELETE_TASK, DONE_TASK } from "./ActionTypes"


export const done_task = (id) => {
    return {
        type : DONE_TASK,
        payload : id
    }
}

export const delete_task = (id) => {
     return {
     type : DELETE_TASK,
     payload: id
     }
}