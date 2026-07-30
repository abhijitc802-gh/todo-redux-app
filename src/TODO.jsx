import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./todo.css";
import { addTask, deleteTask } from "./store";

export const TODO = () => {
  const [task, setTask] = useState("");

  const Task = useSelector((state) => state.task); // ✅ correct
  const dispatch = useDispatch();

  const handlechange = (e) => {
    setTask(e.target.value);
  };

  const handelsubmit = (e) => {
    e.preventDefault();
    if (task.trim() === "") return; // prevent empty
    dispatch(addTask(task));
    setTask("");
  };

  return (
    <div className="container">
      <h1>TODO LIST</h1>

      <form onSubmit={handelsubmit}>
        <input
          type="text"
          placeholder="Add Task"
          value={task}
          onChange={handlechange}
        />
        <button>Add</button>
      </form>

      <ul className="list-container">
        {Task && Task.map((curelm, index) => (
          <li key={index}>
            <p>{index + 1}. {curelm}</p>
            <button onClick={() => dispatch(deleteTask(index))}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};
