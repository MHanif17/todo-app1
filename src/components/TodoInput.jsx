import React, { useState } from "react";
import { FiPlus } from "react-icons/fi";

function TodoInput({ addTodo }) {
  const [todo, setTodo] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addTodo(todo);
    setTodo("");
  };
  return (
    <form action="" onSubmit={handleSubmit} className="mt-2 flex gap-3">
      <label htmlFor=""></label>
      <input
        className="flex-1 rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-800 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        type="text"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />
      <button
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-500 px-4 py-3 font-semibold text-white shadow-md transition hover:bg-indigo-600 active:scale-[.98] disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={!todo.trim()}
      >
        <FiPlus />
        <span className="hidden sm:inline"> Add ToDo</span>
      </button>
    </form>
  );
}

export default TodoInput;
