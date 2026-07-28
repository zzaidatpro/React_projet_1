// src/pages/Home.jsx
import React from 'react';
import HookCard from '../components/HookCard';

// 📍 Import depuis assets/data/ au lieu de data/
import { hooksData } from './assets/data/hooksData';

export default function Home() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px', color: 'white' }}>
        <h1 style={{ fontSize: '2.2rem', marginBottom: '10px' }}>
          Guide des React Hooks ⚓
        </h1>
        <p style={{ opacity: 0.8, fontSize: '1.1rem' }}>
          Découvrez le rôle de chaque Hook officiel.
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