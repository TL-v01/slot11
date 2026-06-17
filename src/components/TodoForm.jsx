// components/TodoForm.jsx

export default function TodoForm({ text, setText, addTodo, inputRef }) {
  return (
    <>
      <input
        ref={inputRef}
        value={text}
        placeholder="Nhập công việc..."
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            addTodo();
          }
        }}
        style={{
          padding: 8,
          width: 250,
        }}
      />

      <button
        onClick={addTodo}
        style={{
          marginLeft: 10,
          padding: 8,
        }}
      >
        Thêm
      </button>
    </>
  );
}
