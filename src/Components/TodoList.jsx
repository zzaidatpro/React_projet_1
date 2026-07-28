import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import './Todo.css';


function useLocalStorage(key, initialValue) {
  // 1. Initialisation de la valeur d'état
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Erreur lors de la lecture de LocalStorage :`, error);
      return initialValue;
    }
  });

  // 2. Mise à jour de LocalStorage à chaque changement de 'value' ou 'key'
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Erreur lors de la sauvegarde dans LocalStorage :`, error);
    }
  }, [key, value]); // <-- Ici 'value' correspond bien à la variable d'état ci-dessus

  return [value, setValue];
}

export default function TodoList() {
  // 1. Custom Hook pour sauvegarder les todos
  const [todos, setTodos] = useLocalStorage('todos_v2', []);
  const [inputValue, setInputValue] = useState('');

  // 2. useRef pour garder le focus sur l'input
  const inputRef = useRef(null);

  // 3. useMemo pour calculer les statistiques sans recalculs inutiles
  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((t) => t.completed).length;
    const remaining = total - completed;
    return { total, completed, remaining };
  }, [todos]);

  // 4. useCallback pour les actions
  const handleAddTodo = useCallback(
    (e) => {
      e.preventDefault();
      if (inputValue.trim() === '') return;

      const newTodo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false,
      };

      setTodos((prevTodos) => [newTodo, ...prevTodos]);
      setInputValue('');
      inputRef.current?.focus();
    },
    [inputValue, setTodos]
  );

  const toggleTodo = useCallback(
    (id) => {
      setTodos((prevTodos) =>
        prevTodos.map((todo) =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      );
    },
    [setTodos]
  );

  const deleteTodo = useCallback(
    (id) => {
      setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
    },
    [setTodos]
  );

  return (
    <div className="todo-container">
      <h2 className="todo-title">Mes Tâches</h2>

      {/* Statistiques calculées par useMemo */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: '#64748b', fontSize: '0.9rem' }}>
        <span>Restantes : <strong>{stats.remaining}</strong></span>
        <span>Terminées : <strong>{stats.completed}</strong></span>
      </div>

      <form onSubmit={handleAddTodo} className="todo-form">
        <input
          ref={inputRef}
          type="text"
          className="todo-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ajouter une tâche..."
        />
        <button type="submit" className="todo-add-btn">
          +
        </button>
      </form>

      <ul className="todo-list">
        {todos.length === 0 ? (
          <p style={{ textAlign: 'center', opacity: 0.7 }}>Zen... aucune tâche !</p>
        ) : (
          todos.map((todo) => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <span className="todo-text" onClick={() => toggleTodo(todo.id)}>
                {todo.text}
              </span>
              <button className="todo-delete-btn" onClick={() => deleteTodo(todo.id)}>
                &times;
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}