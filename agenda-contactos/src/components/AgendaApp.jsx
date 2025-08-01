import React, { useState, useEffect } from 'react';
import FormularioContacto from './FormularioContacto';
import ListaContactos from './ListaContactos';
import BuscadorContactos from './BuscadorContactos';

const LOCAL_KEY = 'contactos';
const CONTACTOS_POR_PAGINA = 4;

const AgendaApp = () => {
  // ✅ Cargar contactos desde localStorage directamente
  const [contactos, setContactos] = useState(() => {
    try {
      const datos = localStorage.getItem(LOCAL_KEY);
      return datos ? JSON.parse(datos) : [];
    } catch (e) {
      console.error('Error cargando contactos:', e);
      return [];
    }
  });

  const [busqueda, setBusqueda] = useState('');
  const [paginaActual, setPaginaActual] = useState(1);

  // Guardar cambios en localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(contactos));
  }, [contactos]);

  const agregarContacto = nuevo => {
    const yaExiste = contactos.some(c => c.correo === nuevo.correo);
    if (yaExiste) return alert('Ya existe un contacto con ese correo.');
    setContactos([...contactos, nuevo]);
    setPaginaActual(1);
  };

  const borrarContacto = correo => {
    const nuevos = contactos.filter(c => c.correo !== correo);
    setContactos(nuevos);
  };

  const contactosFiltrados = contactos.filter(c =>
    c.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    c.correo.toLowerCase().includes(busqueda.toLowerCase())
  );

  const totalPaginas = Math.ceil(contactosFiltrados.length / CONTACTOS_POR_PAGINA);
  const inicio = (paginaActual - 1) * CONTACTOS_POR_PAGINA;
  const contactosPagina = contactosFiltrados.slice(inicio, inicio + CONTACTOS_POR_PAGINA);

  const cambiarPagina = dir => {
    setPaginaActual(prev => {
      const nueva = prev + dir;
      if (nueva < 1) return 1;
      if (nueva > totalPaginas) return totalPaginas;
      return nueva;
    });
  };

  return (
    <div className="min-h-screen bg-neutral-900 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-neutral-800 p-6 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">Agenda de Contactos</h1>

        <BuscadorContactos busqueda={busqueda} setBusqueda={setBusqueda} />
        <FormularioContacto agregarContacto={agregarContacto} />
        <ListaContactos contactos={contactosPagina} borrarContacto={borrarContacto} />

        {totalPaginas > 1 && (
          <div className="flex justify-center items-center gap-4 mt-6">
            <button
              onClick={() => cambiarPagina(-1)}
              disabled={paginaActual === 1}
              className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600 disabled:opacity-40"
            >
              Anterior
            </button>
            <span>Página {paginaActual} de {totalPaginas}</span>
            <button
              onClick={() => cambiarPagina(1)}
              disabled={paginaActual === totalPaginas}
              className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600 disabled:opacity-40"
            >
              Siguiente
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AgendaApp;
