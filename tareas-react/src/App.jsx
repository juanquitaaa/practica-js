import { useState } from 'react';
import './App.css';
import ListaTareas from './components/ListaTareas';
import ResumenTareas from './components/ResumenTareas';
import AccionesTareas from './components/AccionesTareas';
import FormularioTarea from './components/FormularioTarea';

function App() {

  const [tareas, setTareas] = useState([]); 

  function handleAgregar(texto){
    const id = crypto.randomUUID();
    const nuevaTarea = {
      id,
      texto,
      completada: false
    };
    setTareas([...tareas, nuevaTarea]);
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

  return (
    <>
      <h1>Mis tareas</h1>
      <FormularioTarea
        onAgregar={handleAgregar}
      />
      <ResumenTareas
        tareas={tareas}
        pendientes={pendientes}
      />
      <ListaTareas
        tareas={tareas}
        onCompletar={handleCompletar}
        onEliminar={handleEliminar}
      />
      <AccionesTareas
        onBorrarCompletadas={handleBorrarCompletadas}
        onBorrarTodo={handleBorrarTodo}
        pendientes={pendientes}
        totalTareas={tareas.length}
      />
    </>
  )
}

export default App
