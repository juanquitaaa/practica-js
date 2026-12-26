import { useState } from 'react';
import Tarea from './Tarea';

const OPCIONES_FILTRO = [
  { valor: 'todas', etiqueta: 'Todas' },
  { valor: 'pendientes', etiqueta: 'Pendientes' },
  { valor: 'completadas', etiqueta: 'Completadas' },
];

export default function ListaTareas({ tareas, onCompletar, onEliminar }) {
  const [filtro, setFiltro] = useState('todas');

  const tareasVisibles = tareas.filter(tarea => {
    if (filtro === 'pendientes') {
      return !tarea.completada;
    }
    if (filtro === 'completadas') {
      return tarea.completada;
    }
    return true;
  });

  return (
    <>
      <div>
        {OPCIONES_FILTRO.map(opcion => (
          <button
            key={opcion.valor}
            type="button"
            onClick={() => setFiltro(opcion.valor)}
            disabled={filtro === opcion.valor}
          >
            {opcion.etiqueta}
          </button>
        ))}
      </div>

      <ul>
        {tareasVisibles.map(tarea => (
          <Tarea
            key={tarea.id}
            tarea={tarea}
            onCompletar={onCompletar}
            onEliminar={onEliminar}
          />
        ))}
      </ul>
    </>
  );
}