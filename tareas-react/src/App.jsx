import { useState } from 'react';
import './App.css';

function App() {

  const [texto, setTexto] = useState('');
  const [tareas, setTareas] = useState([]);
  const [error, setError] = useState(false);

  function handleSubmit(e){
    e.preventDefault();
    const textoLimpio = texto.trim();
    if(textoLimpio === ''){
      setError(true);
    } else {
      setError(false);
      const id = crypto.randomUUID();
      const nuevaTarea = {
        id,
        texto:textoLimpio,
        completada: false
      };
      setTareas([...tareas, nuevaTarea]);
      setTexto('');
    }
  }

  function handleChange(e){
    setTexto(e.target.value);
  }

  function handleCompletar(idTarea){
    setTareas(tareas.map(tarea=>{
      if(tarea.id === idTarea){
        return {
          ...tarea,
          completada: !tarea.completada
        };
      } else {
        return tarea;
      }
    }));
  }

  function handleEliminar(idTarea){
    setTareas(tareas.filter(tarea => tarea.id!==idTarea));
  }

  function handleBorrarCompletadas(){
    setTareas(tareas.filter(tarea => !tarea.completada));
  }

  function handleBorrarTodo(){
    setTareas([]);
  }

  const pendientes = tareas.filter(tarea => !tarea.completada).length;
  const textoTareas = pendientes === 1
  ? 'Tienes 1 tarea pendiente.'
  : `Tienes ${pendientes} tareas pendientes.`;

  return (
    <>
      <h1>Mis tareas</h1>
      <form onSubmit={handleSubmit}>
        <input
          placeholder='Nombre de la tarea'
          onChange={handleChange}
          value={texto}
        />
        <button type='submit'>Agregar tarea</button>
      </form>
      {error && <p>La tarea debe tener nombre</p>}
      {tareas.length === 0 ? <p>No tienes tareas!</p> : <p>{textoTareas}</p>}
      <ul>
        {tareas.map(tarea =>          
          <li key={tarea.id} className={tarea.completada? 'completada': null}>
            {tarea.texto}
            <button type='button' onClick={() => handleCompletar(tarea.id)}>✓</button>
            <button type='button' onClick={() => handleEliminar(tarea.id)}>✕</button>
          </li>    
        )}
      </ul> 
      <button type='button' onClick={handleBorrarCompletadas} disabled={pendientes === tareas.length}>Borrar completadas</button>
      <button type='button' onClick={handleBorrarTodo} disabled={tareas.length === 0}>Borrar todo</button>
    </>
  )
}

export default App
