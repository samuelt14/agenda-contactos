import React from 'react';

const Contacto = ({ contacto, onDelete }) => {
  const { nombre, correo, telefono } = contacto;

  return (
    <div className="contact-card">
      <h3>{nombre}</h3>
      <p><strong>Correo:</strong> {correo}</p>
      <p><strong>Teléfono:</strong> {telefono}</p>
      <button onClick={() => onDelete(correo)}>Eliminar</button>
    </div>
  );
};

export default Contacto;
