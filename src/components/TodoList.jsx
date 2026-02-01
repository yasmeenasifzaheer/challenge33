import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleTodo, deleteTodo } from "../store/todoSlice";

function TodoList() {
  const todos = useSelector((state) => state.todos.items);
  const dispatch = useDispatch();

  return (
    <div className="todo-list">
      {todos.length === 0 && <p>No todos yet!</p>}
      {todos.map((todo) => (
        <div key={todo.id} className="todo-item">
          <span
            onClick={() => dispatch(toggleTodo(todo.id))}
            className={todo.completed ? "completed" : ""}
          >
            {todo.text}
          </span>
          <button onClick={() => dispatch(deleteTodo(todo.id))}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default TodoList;
