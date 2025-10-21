import React from 'react';

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={`todo-item ${todo.completed ? 'done' : ''}`}>
      <span className="text" onClick={() => onToggle(todo._id)}>
        {todo.text}
      </span>
      <div className="actions">
        <button onClick={() => onToggle(todo._id)}>
          {todo.completed ? 'Undo' : 'Done'}
        </button>
        <button onClick={() => onDelete(todo._id)}>Delete</button>
      </div>
    </li>
  );
}