import React, { useEffect, useState } from 'react';
import { fetchTodos, createTodo, updateTodo, deleteTodo } from './api';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // load todos
  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchTodos()
      .then(data => { if (mounted) setTodos(data); })
      .catch(err => { if (mounted) setError(err.message); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  const handleAdd = async (text) => {
    try {
      const newTodo = await createTodo(text);
      setTodos(prev => [newTodo, ...prev]);
    } catch (e) {
      alert('Could not add todo: ' + e.message);
    }
  };

  const handleToggle = async (id) => {
    try {
      const todo = todos.find(t => t._id === id);
      const updated = await updateTodo(id, { completed: !todo.completed });
      setTodos(prev => prev.map(t => t._id === id ? updated : t));
    } catch (e) {
      alert('Could not update todo: ' + e.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      setTodos(prev => prev.filter(t => t._id !== id));
    } catch (e) {
      alert('Could not delete todo: ' + e.message);
    }
  };

  return (
    <div className="app">
      <h1>📝 To-Do App</h1>
      <TodoInput onAdd={handleAdd} />
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      <TodoList todos={todos} onToggle={handleToggle} onDelete={handleDelete} />
    </div>
  );
}