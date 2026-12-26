export default function AccionesTareas({onBorrarCompletadas, onBorrarTodo, pendientes, totalTareas}){
    return(
        <>
            <button type='button' onClick={onBorrarCompletadas} disabled={pendientes === totalTareas}>Borrar completadas</button>
            <button type='button' onClick={onBorrarTodo} disabled={totalTareas === 0}>Borrar todo</button>
        </>        
    );
}