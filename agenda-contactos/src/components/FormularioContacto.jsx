import React, { useState } from 'react';

const FormularioContacto = ({ agregarContacto }) => {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [error, setError] = useState('');

  const esCorreoValido = (correo) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nombre || !correo || !telefono) {
      setError('Todos los campos son obligatorios.');
      return;
    }

    if (!esCorreoValido(correo)) {
      setError('El correo no es válido.');
      return;
    }

    setError('');
    agregarContacto({ nombre, correo, telefono });

    // Limpiar campos
    setNombre('');
    setCorreo('');
    setTelefono('');
  };

  return (
    <form onSubmit={handleSubmit} className="formulario-contacto">
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <input
        type="email"
        placeholder="Correo"
        value={correo}
        onChange={(e) => setCorreo(e.target.value)}
      />
      <input
        type="tel"
        placeholder="Teléfono"
        value={telefono}
        onChange={(e) =>
          setTelefono(e.target.value.replace(/\D/g, ''))
        }
      />
      {error && <p className="error">{error}</p>}
      <button type="submit">Agregar</button>
    </form>
  );
};

export default FormularioContacto;
