// components/TodoList.jsx
// components/TodoList.jsx

import TodoItem from "./TodoItem";

export default function TodoList({ todos, onToggle, onDelete }) {
  if (todos.length === 0) {
    return <p>Chưa có công việc nào.</p>;
  }

  return (
    <ul
      style={{
        listStyle: "none",
        padding: 0,
      }}
    >
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
