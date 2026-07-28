import React, { useState } from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import TodoList from './components/TodoList';

// Composant réutilisable pour afficher chaque Hook dans la page d'accueil
function HookCard({ title, category, role, codeExample, useCase }) {
  const [showCode, setShowCode] = useState(false);

  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.08)',
      backdropFilter: 'blur(10px)',
      borderRadius: '12px',
      padding: '20px',
      marginBottom: '20px',
      border: '1px solid rgba(255, 255, 255, 0.15)',
      color: '#ffffff'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <h3 style={{ margin: 0, color: '#38bdf8' }}>{title}</h3>
        <span style={{
          fontSize: '0.8rem',
          padding: '4px 10px',
          borderRadius: '20px',
          background: 'rgba(56, 189, 248, 0.2)',
          color: '#38bdf8'
        }}>
          {category}
        </span>
      </div>

      <p style={{ margin: '0 0 10px 0', lineHeight: '1.5', opacity: 0.9 }}>
        <strong>Rôle :</strong> {role}
      </p>

      <p style={{ margin: '0 0 15px 0', fontSize: '0.9rem', opacity: 0.75 }}>
        💡 <em>Cas d'usage : {useCase}</em>
      </p>

      <button
        onClick={() => setShowCode(!showCode)}
        style={{
          background: 'transparent',
          border: '1px solid #38bdf8',
          color: '#38bdf8',
          padding: '6px 12px',
          borderRadius: '6px',
          cursor: 'pointer',
          fontSize: '0.85rem'
        }}
      >
        {showCode ? 'Masquer l\'exemple' : 'Voir l\'exemple de code'}
      </button>

      {showCode && (
        <pre style={{
          background: '#0f172a',
          color: '#e2e8f0',
          padding: '12px',
          borderRadius: '8px',
          marginTop: '12px',
          overflowX: 'auto',
          fontSize: '0.85rem',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <code>{codeExample}</code>
        </pre>
      )}
    </div>
  );
}

// Composant Page d'Accueil complet
function Home() {
  const hooksData = [
    {
      title: 'useState',
      category: 'Fondamental',
      role: 'Conserver et mettre à jour une donnée réactive locale dans un composant. Quand l\'état change, le composant se re-rend.',
      useCase: 'Gérer la valeur d\'un champ de texte, ouvrir/fermer un menu, compter des clics.',
      codeExample: `const [count, setCount] = useState(0);

// Utilisation
<button onClick={() => setCount(count + 1)}>
  Clics : {count}
</button>`
    },
    {
      title: 'useEffect',
      category: 'Fondamental',
      role: 'Exécuter des effets secondaires en réaction aux changements de l\'application (au montage, démontage ou mise à jour).',
      useCase: 'Appeler une API REST, synchroniser avec LocalStorage, créer un timer.',
      codeExample: `useEffect(() => {
  // Exécuté au chargement ou si 'id' change
  fetchData(id);
}, [id]);`
    },
    {
      title: 'useContext',
      category: 'Fondamental',
      role: 'Accéder à des données globales partagées dans toute l\'application sans devoir passer des props manuellement à chaque niveau.',
      useCase: 'Gestion du thème (sombre/clair), profil de l\'utilisateur connecté, langue.',
      codeExample: `const { theme, setTheme } = useContext(ThemeContext);

return <button onClick={() => setTheme('dark')}>Thème : {theme}</button>;`
    },
    {
      title: 'useRef',
      category: 'Performance & DOM',
      role: 'Cibler directement un élément du DOM HTML ou conserver une valeur modifiable qui NE déclenche PAS de re-rendu lors des changements.',
      useCase: 'Mettre le focus sur un champ <input>, mesurer la taille d\'un bloc HTML.',
      codeExample: `const inputRef = useRef(null);

// Mettre le focus automatique
inputRef.current.focus();

return <input ref={inputRef} />;`
    },
    {
      title: 'useMemo',
      category: 'Performance',
      role: 'Mémoriser le résultat d\'un calcul lourd et éviter de le réexécuter à chaque rendu si ses dépendances n\'ont pas changé.',
      useCase: 'Filtrer ou trier une grande liste de données.',
      codeExample: `const remainingTasks = useMemo(() => {
  return todos.filter(t => !t.completed).length;
}, [todos]);`
    },
    {
      title: 'useCallback',
      category: 'Performance',
      role: 'Mémoriser la définition d\'une fonction pour éviter sa re-création inutile à chaque rendu du composant parent.',
      useCase: 'Optimiser le passage de fonctions de mise à jour aux composants enfants.',
      codeExample: `const deleteTodo = useCallback((id) => {
  setTodos(prev => prev.filter(t => t.id !== id));
}, [setTodos]);`
    },
    {
      title: 'useReducer',
      category: 'Architecture',
      role: 'Gérer une logique d\'état complexe à l\'aide d\'un reducer et d\'actions (alternative recommandée à useState pour des états élaborés).',
      useCase: 'Formulaires complexes à plusieurs étapes, gestionnaires de paniers d\'achat.',
      codeExample: `const [state, dispatch] = useReducer(reducer, initialState);

// Déclencher une action
dispatch({ type: 'ADD_ITEM', payload: newItem });`
    }
  ];

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px', color: 'white' }}>
        <h1 style={{ fontSize: '2.2rem', marginBottom: '10px' }}>
          Guide des React Hooks ⚓
        </h1>
        <p style={{ opacity: 0.8, fontSize: '1.1rem' }}>
          Découvrez le rôle de chaque Hook officiel et leur utilité dans le développement React.
        </p>
      </header>

      <main>
        {hooksData.map((hook) => (
          <HookCard key={hook.title} {...hook} />
        ))}
      </main>
    </div>
  );
}

export default function App() {
  const linkStyle = ({ isActive }) => ({
    color: 'white',
    textDecoration: isActive ? 'underline' : 'none',
    fontWeight: 'bold',
    opacity: isActive ? 1 : 0.7,
    transition: 'opacity 0.2s ease'
  });

  return (
    <div style={{ fontFamily: 'sans-serif', minHeight: '100vh', paddingBottom: '40px' }}>
      {/* Navigation */}
      <nav style={{
        display: 'flex',
        gap: '20px',
        justifyContent: 'center',
        padding: '20px',
        background: 'rgba(0,0,0,0.2)',
        backdropFilter: 'blur(8px)',
        marginBottom: '20px'
      }}>
        <NavLink to="/" style={linkStyle}>
          Accueil & Guide Hooks
        </NavLink>
        <NavLink to="/todo" style={linkStyle}>
          Ma TodoList
        </NavLink>
      </nav>

      {/* Configuration des routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/todo" element={<TodoList />} />
      </Routes>
    </div>
  );
}