import React from 'react';

const BuscadorContactos = ({ busqueda, setBusqueda }) => {
  return (
    <input
      type="text"
      placeholder="Buscar..."
      value={busqueda}
      onChange={e => setBusqueda(e.target.value)}
    />
  );
};

export default BuscadorContactos;
