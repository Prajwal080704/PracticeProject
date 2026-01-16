import React, { useState, useEffect } from "react";

function Todo() {
  const [todos, setTodos] = useState(() => {

    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (input.trim() === "") return; 
    setTodos([...todos, input.trim()]);
    setInput("");
  };

  const removeTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") addTodo();
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Todo List App</h2>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyPress}
        placeholder="Add a todo..."
        style={{ padding: "8px", width: "200px" }}
        />
        <button onClick={addTodo} style={{ marginLeft: "10px", padding: "8px" }}>
        Add
        </button>

     <ul style={{ listStyleType: "none", padding: 0, marginTop: "20px" }}>
        {todos.map((todo, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            {todo}
            <button
              onClick={() => removeTodo(index)}
              style={{
                marginLeft: "10px",
                padding: "5px 10px",
                backgroundColor: "red",
                color: "white",
                border: "none",
                borderRadius: "4px",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;
