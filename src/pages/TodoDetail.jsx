import { useParams, Link } from 'react-router-dom';

function TodoDetail({ todos }) {
  // Récupère le ":id" écrit dans l'URL
  const { id } = useParams();
  
  // Trouve la tâche correspondante
  const todo = todos.find(t => t.id === parseInt(id));

  if (!todo) {
    return <h2>Tâche introuvable</h2>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Détails de la tâche</h1>
      <h2>{todo.text}</h2>
      <p><strong>Statut :</strong> {todo.completed ? 'Terminée ✅' : 'En cours ⏳'}</p>
      <p><strong>Description :</strong> {todo.description}</p>
      
      {/* Lien pour retourner à l'accueil */}
      <Link to="/" style={{ display: 'block', marginTop: '20px', color: 'green' }}>
        🔙 Retour à la liste
      </Link>
    </div>
  );
}

export default TodoDetail;
