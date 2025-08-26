import { ADD_TASK, TOGGLE_DONE, EDIT_TASK } from "./actionTypes";

export const addTask = (newTask) => {
    return {type: ADD_TASK, payload: newTask}
}

export const toggleTask = (idTask) => {
    return {type: TOGGLE_DONE, payload: idTask}
}

export const editTask = (idTask, newDescription) => {
    return {type: EDIT_TASK, payload: {idTask, newDescription}}
}