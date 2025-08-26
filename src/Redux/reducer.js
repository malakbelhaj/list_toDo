import { ADD_TASK, TOGGLE_DONE, EDIT_TASK } from "./actionTypes";

const initialState = {
  tasks: [],
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TASK:
      return { ...state, tasks: [...state.tasks, action.payload] };
    case TOGGLE_DONE:
      return {
        ...state,
        tasks: state.tasks.map((el) =>
          el.id === action.payload ? (el = { ...el, isDone: !el.isDone }) : el
        ),
      };
    case EDIT_TASK:
      return {
        ...state,
        tasks: state.tasks.map((el) =>
          el.id === action.payload.idTask
            ? (el = { ...el, description: action.payload.newDescription })
            : el
        ),
      };
    default:
      return state;
  }
};

export default reducer;
