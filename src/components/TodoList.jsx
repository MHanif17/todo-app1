import { useState } from "react";
import {
  FaCheck,
  FaEdit,
  FaSave,
  FaTimes,
  FaTrash,
  FaUndo,
} from "react-icons/fa";
import { FiCheck } from "react-icons/fi";

function TodoList({ todo, completeTodo, deleteTodo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [input, setInput] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    editTodo(todo.id, input);
    setIsEditing(false);
  }

  function onKeyDown(e) {
    if (e.key === "Enter") return handleSubmit();
    if (e.key === "Escape") {
      setInput(todo.text);
      setIsEditing(false);
    }
  }

  return (
    <div
      className={`flex items-center gap-3 p-4 rounded-lg border transition-colors ${
        todo.isComplete
          ? "bg-green-50 border-green-200"
          : "bg-white border-gray-200"
      } shadow-sm mb-3`}
    >
      {/* // Checkbox */}
      <button
        onClick={() => completeTodo(todo.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
          todo.isComplete
            ? "bg-green-500 border-green-500 text-white"
            : "border-gray-300 hover:border-green-500"
        }`}
      >
        {todo.isComplete && <FiCheck className="text-xs" />}
      </button>

      {/* ToDO text or Edit Input */}
      {isEditing ? (
        <form action="" onSubmit={handleSubmit} className="flex-1 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200"
            autoFocus
          />

          {/* Button */}
          <div className="flex gap-1">
            {" "}
            <button
              type="submit"
              className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
              title="Save"
            >
              <FaSave />
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
            >
              <FaTimes />
            </button>
          </div>
        </form>
      ) : (
        <>
          <span
            className={`flex-1 text-left ${
              todo.isComplete ? "line-through text-gray-500" : "text-gray-800"
            }`}
          >
            {todo.text}
          </span>

          {/* Actions Buttons */}
          <div>
            {!todo.isComplete && (
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
              >
                <FaEdit />
              </button>
            )}

            <button
              onClick={() => completeTodo(todo.id)}
              className={`p-2 rounded-lg transition-colors ${
                todo.isComplete
                  ? "text-yellow-600 hover:bg-yellow-100"
                  : "text-green-600 hover:bg-green-100"
              }`}
              tittle={todo.isComplete ? "Undo" : "Complete"}
            >
              {todo.isComplete ? <FaUndo /> : <FaCheck />}
            </button>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
              title="Delete"
            >
              <FaTrash />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TodoList;
