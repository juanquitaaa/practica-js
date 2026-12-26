export default function ResumenTareas({tareas, pendientes}){
      const textoTareas = pendientes === 1
        ? 'Tienes 1 tarea pendiente.'
        : `Tienes ${pendientes} tareas pendientes.`;
    return(        
        tareas.length === 0 ? <p>No tienes tareas!</p> : <p>{textoTareas}</p>       
    );
}