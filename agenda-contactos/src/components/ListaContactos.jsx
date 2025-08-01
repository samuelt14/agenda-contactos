import React from 'react';
import Contacto from './Contacto';

const ListaContactos = ({ contactos, borrarContacto }) => {
  return (
    <div>
      {contactos.map(contacto => (
        <Contacto
          key={contacto.correo}
          contacto={contacto}
          onDelete={borrarContacto}
        />
      ))}
    </div>
  );
};

export default ListaContactos;
