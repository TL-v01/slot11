// components/TodoItem.jsx

import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

export default function TodoItem({ todo, onToggle, onDelete }) {
  const { darkMode } = useContext(ThemeContext);

  return (
    <li
      style={{
        marginBottom: 10,
        padding: 10,
        border: "1px solid #ccc",
        borderRadius: 6,
        background: darkMode ? "#333" : "#fff",
      }}
    >
      <span
        onClick={() => onToggle(todo.id)}
        style={{
          cursor: "pointer",
          textDecoration: todo.completed ? "line-through" : "none",
        }}
      >
        {todo.text}
      </span>

      <button onClick={() => onDelete(todo.id)} style={{ marginLeft: 10 }}>
        Xóa
      </button>
    </li>
  );
}
