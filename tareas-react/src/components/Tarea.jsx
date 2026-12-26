export default function Tarea({tarea, onCompletar, onEliminar}){
    return (
        <li className={tarea.completada? 'completada': null}>
            {tarea.texto}
            <button type='button' onClick={() => onCompletar(tarea.id)}>✓</button>
            <button type='button' onClick={() => onEliminar(tarea.id)}>✕</button>
        </li> 
    );
}