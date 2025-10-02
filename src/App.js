import React, { useEffect, useState } from 'react';

function App() {
  const [candidatos, setCandidatos] = useState([]);  
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    // Cambié la URL para que apunte al backend en Render
    fetch('https://candidatos-backend.onrender.com/api/public/candidatos')
      .then(res => res.json())
      .then(data => {
        setCandidatos(data.data || []);  
      })
      .catch(err => {
        console.error('Error cargando candidatos:', err);
        setCandidatos([]);  
      });
  }, []);

  const handleVote = () => {
    if (selectedId === null) {
      alert('Por favor seleccioná un candidato para votar.');
      return;
    }

    const candidato = candidatos.find(c => c.id === selectedId);

    alert(`¡Gracias por votar por ${candidato.attributes.NombreCandidato}!`);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Encuesta: Elegí a tu candidato</h1>

      {!Array.isArray(candidatos) || candidatos.length === 0 ? (
        <p>Cargando candidatos...</p>
      ) : (
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
          {candidatos.map(c => {
            const { id, attributes } = c;
            const imagenUrl = attributes.imageCAndidato?.url;

            return (
              <div
                key={id}
                style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}
              >
                <h3>{attributes.NombreCandidato}</h3>
                {imagenUrl && (
                  <img
                    src={`https://candidatos-backend.onrender.com${imagenUrl}`} // URL absoluta del backend
                    alt={attributes.NombreCandidato}
                    width="200"
                    style={{ display: 'block', marginBottom: '10px' }}
                  />
                )}

                <label>
                  <input
                    type="radio"
                    name="voto"
                    checked={selectedId === id}
                    onChange={() => setSelectedId(id)}
                  />
                  Votar por este candidato
                </label>
              </div>
            );
          })}
        </div>
      )}

      <button
        onClick={handleVote}
        style={{ marginTop: '20px', padding: '10px 20px', fontSize: '16px' }}
      >
        Votar
      </button>
    </div>
  );
}

export default App;
