import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  return (
    <div className="app">
      <h1>Redux Toolkit Todo App</h1>
      <div className="todo-container">
        <TodoForm />
        <TodoList />
      </div>
    </div>
  );
}

export default App;
