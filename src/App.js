import React, { useEffect, useState } from 'react';

function App() {
  const [candidatos, setCandidatos] = useState([]);  // Estado inicial vacío
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    // 🔄 Carga la lista de candidatos desde la API de Strapi (ruta corregida)
    fetch('http://localhost:1337/api/public/candidatos?populate=imageCAndidato')
      .then(res => res.json())
      .then(data => {
        setCandidatos(data.data || []);  // Protege contra null
      })
      .catch(err => {
        console.error('Error cargando candidatos:', err);
        setCandidatos([]);  // Evita null si falla la carga
      });
  }, []);

  const handleVote = () => {
    if (selectedId === null) {
      alert('Por favor seleccioná un candidato para votar.');
      return;
    }

    const candidato = candidatos.find(c => c.id === selectedId);

    // ✅ Botón para votar que muestra alerta con el nombre del candidato elegido
    alert(`¡Gracias por votar por ${candidato.attributes.NombreCandidato}!`);

    // Aquí se podría enviar la votación a Strapi o a otro backend
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Encuesta: Elegí a tu candidato</h1>

      {/* Mensaje mientras carga o no hay candidatos */}
      {!Array.isArray(candidatos) || candidatos.length === 0 ? (
        <p>Cargando candidatos...</p>  // Mensaje de carga
      ) : (
        <div style={{ display: 'flex', gap: '40px' }}>
          {/* 🔄 Muestra la lista de candidatos */}
          {candidatos.map(c => {
            const { id, attributes } = c;
            const imagenUrl = attributes.imageCAndidato?.url;

            return (
              <div
                key={id}
                style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}
              >
                {/* 🖼️ Muestra la imagen y el nombre del candidato */}
                <h3>{attributes.NombreCandidato}</h3>
                {imagenUrl && (
                  <img
                    src={`http://localhost:1337${imagenUrl}`}
                    alt={attributes.NombreCandidato}
                    width="200"
                    style={{ display: 'block', marginBottom: '10px' }}
                  />
                )}

                {/* ✅ Añade un input tipo radio para que el usuario pueda votar por este candidato */}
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

      {/* ✅ Botón para enviar el voto */}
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
