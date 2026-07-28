import { Link } from 'react-router-dom';

function TodoItem({ todo }) {
  return (
    <li style={{ margin: '10px 0', textDecoration: todo.completed ? 'line-through' : 'none' }}>
      <span>{todo.text}</span>
      {/* Le Link génère un lien cliquable sans recharger la page */}
      <Link to={`/todo/${todo.id}`} style={{ marginLeft: '15px', color: 'blue' }}>
        Voir les détails
      </Link>
    </li>
  );
}

export default TodoItem;
