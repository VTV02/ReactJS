import "./component/todo/todo.css";
import TodoNew from "./component/todo/ToDoNew";
import ToDoData from "./component/todo/ToDoData";
import { useState } from "react";

function App() {
  const [todoList, setTodoList] = useState([
    { id: 1, name: "Learning React" },
    { id: 2, name: "Learning NodeJS" },
    { id: 3, name: "Watching Youtube" },
  ]);

  const addNewTodo = (name) => {
    const newTodo = {
      id: 3,
      name: name,
    };
    setTodoList([...todoList, newTodo]);
  };

  return (
    <div className="d-flex flex-column align-items-center mt-3">
      <h1 className="text-success">To Do List</h1>
      <TodoNew addNewTodo={addNewTodo} />
      <ToDoData todo={todoList} />
    </div>
  );
}

export default App;
