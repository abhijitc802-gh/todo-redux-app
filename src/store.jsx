import { createStore } from "redux";

const ADD_TASK = "task/add";
const DELETE_TASK = "task/delete";

const initialState = {
  task: []
};

const taskReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TASK:
      return {
        ...state,
        task: [...state.task, action.payload]
      };

    case DELETE_TASK:
      return {
        ...state,
        task: state.task.filter((_, index) => index !== action.payload)
      };

    default:
      return state;
  }
};

export const store = createStore(taskReducer);

export const addTask = (data) => {
  return { type: ADD_TASK, payload: data };
};

export const deleteTask = (id) => {
  return { type: DELETE_TASK, payload: id };
};
