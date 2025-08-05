import React, { useState } from "react";
import { TodoList } from "./components/TodoList/TodoList";


function App() {
  const [todos, setTodos] = useState([
    { id: 1, title: "Buy milk" },
    { id: 2, title: "Walk the dog" },
  ]);

  const handleUpdate = (updatedTodo) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === updatedTodo.id ? updatedTodo : todo))
    );
  };

  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <main>
      <h1>My To-Do List</h1>
      <TodoList todos={todos} onUpdate={handleUpdate} onDelete={handleDelete} />
    </main>
  );
}

export default App;
