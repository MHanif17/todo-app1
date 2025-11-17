import React, { useEffect, useMemo, useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

function Todo() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState(
    () => localStorage.getItem("filter") || "all"
  );

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const activeTodos = useMemo(
    () => todos.filter((todo) => !todo.isComplete).length,
    [todos]
  );

  const visibleTodo = useMemo(() => {
    if (filter === "active") return todos.filter((todo) => !todo.isComplete);
    if (filter === "complete") return todos.filter((todo) => todo.isComplete);
    return todos;
  }, [todos, filter]);

  function addTodo(todo) {
    const newTodo = todo.trim();
    if (!newTodo) return;

    setTodos((prevTodos) => [
      ...prevTodos,
      { id: Date.now(), text: newTodo, isComplete: false },
    ]);
  }

  function editTodo(id, input) {
    const newTodo = input.trim();
    if (!newTodo) return;

    setTodos((prevTodos) =>
      prevTodos.map((prevTodo) =>
        prevTodo.id === id
          ? { ...prevTodo, text: newTodo, isComplete: false }
          : prevTodo
      )
    );
  }

  function completeTodo(id) {
    setTodos((prevTodos) =>
      prevTodos.map((prevTodo) =>
        prevTodo.id === id
          ? { ...prevTodo, isComplete: !prevTodo.isComplete }
          : prevTodo
      )
    );
  }

  function deleteTodo(id) {
    setTodos((prevTodos) => prevTodos.filter((prevTodo) => prevTodo.id !== id));
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-500 via-orange-300 to-indigo-500 p-4 sm:p-6 md:p-10">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white shadow-xl  p-4 sm:p-6 md:p-10 mt-20">
        <header className="mb-4 sm:mb-6 md:mb-8">
          <h1 className="text-2xl text-center sm:text-3xl font-bold text-indigo-800">
            To Do List
          </h1>
        </header>

        <TodoInput addTodo={addTodo} />

        {/* Stats & Filter */}
        <div className="flex flex-col sm:flex-row justify-between items-center mt-6 mb-4">
          <div className="text-md text-gray-600 mb-2 sm:mb-0">
            {" "}
            <strong className="mx-2">{activeTodos}</strong>
            {activeTodos === 1 ? "item left" : "item left"}
          </div>

          <div className="flex space-x-2 mb-4 sm:mb-0">
            <button
              onClick={() => setFilter("all")}
              className={`px-3 py-1 text-sm rounded-full transition-colors ${
                filter === "all"
                  ? "bg-indigo-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              ALL
            </button>
            <button
              onClick={() => setFilter("active")}
              className={`px-3 py-1 text-sm rounded-full transition-colors ${
                filter === "active"
                  ? "bg-indigo-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              ACTIVE
            </button>
            <button
              onClick={() => setFilter("complete")}
              className={`px-3 py-1 text-sm rounded-full transition-colors ${
                filter === "complete"
                  ? "bg-indigo-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              COMPLETED
            </button>
          </div>

          <button
            onClick={() =>
              setTodos((prevTodos) =>
                prevTodos.filter((prevTodo) => !prevTodo.isComplete)
              )
            }
            className="px-3 py-1 text-sm bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
          >
            CLEAR COMPLETED
          </button>
        </div>

        <div className="mt-4">
          {visibleTodo.length === 0 ? (
            <div className="text-center text-gray-500 text-md">
              {filter === "all"
                ? "No tasks yet. Add one above"
                : filter === "active"
                ? "No active tasks"
                : "No completed task"}
            </div>
          ) : (
            visibleTodo.map((todo) => (
              <TodoList
                key={todo.id}
                todo={todo}
                completeTodo={completeTodo}
                deleteTodo={deleteTodo}
                editTodo={editTodo}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Todo;
