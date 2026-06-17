import { useCallback, useEffect, useRef, useState, useMemo } from "react";
import useLocalStorage from "./hooks/useLocalStorage";
import { ThemeContext } from "./contexts/ThemeContext";
import { FaMoon, FaSun } from "react-icons/fa";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [text, setText] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [todos, setTodos] = useLocalStorage("todos", []);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  
  useEffect(() => {
    document.title = `Todos (${todos.length})`;
  }, [todos]);
  const addTodo = useCallback(() => {
    if (!text.trim()) return;
    const newTodo = {
      id: Date.now(),
      text, 
      completed: false, 
    };
    
    setTodos((prev) => [...prev, newTodo]); 
    setText("");
    inputRef.current?.focus();
  }, [text, setTodos]);


  const toggleTodo = useCallback(
    (id) => {
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === id 
            ? {
                ...todo,
                completed: !todo.completed,
              }
            : todo,
        ),
      );
    },
    [setTodos],
  );
  
  const deleteTodo = useCallback(
    (id) => {
      
      setTodos((prev) => prev.filter((todo) => todo.id != id));
    },
    [setTodos],
  );
  
  const countTodos = useMemo(() => {
    return todos.filter((todo) => !todo.completed).length;
  }, [todos]);
  return (
    <ThemeContext.Provider value={{ darkMode }}>
      <div
        style={{
          minHeight: "100vh",
          padding: 20,
          background: darkMode ? "#1e1e1e" : "#f5f5f5",
          color: darkMode ? "#fff" : "#000",
        }}
      >
        <h1>React Hooks Demo</h1>
        <button onClick={() => setDarkMode((prev) => !prev)}>
          {darkMode ? (
            <>
              <FaSun size={18} />
              Light Mode
            </>
          ) : (
            <>
              <FaMoon size={18} />
              Dark Mode
            </>
          )}
        </button>
        <h3>Add Todo List</h3>
        <TodoForm
          text={text}
          setText={setText}
          addTodo={addTodo}
          inputRef={inputRef}
        ></TodoForm>
        <h3> Chưa hoàn thành: {countTodos} </h3>
        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        ></TodoList>
      </div>
    </ThemeContext.Provider>
  );
}
export default App;
