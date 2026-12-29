import { TAMANO_MAXIMO_EQUIPO } from "../constantes";

export default function BotonAgregarEquipo({equipo, pokemon, onAgregar}){

    const estaEnEquipo = equipo.some(pokemonEquipo => pokemonEquipo.id === pokemon.id);
    const equipoLleno = equipo.length >= TAMANO_MAXIMO_EQUIPO;
    
    let mensajeBoton = '';
    
    if(estaEnEquipo){
        mensajeBoton = 'Ya está en el equipo';
    } else if(equipoLleno){
        mensajeBoton = 'El equipo está lleno';
    } else {
        mensajeBoton = 'Agregar al equipo';
    }

    return(
        <button type='button' onClick={()=>onAgregar(pokemon)} disabled={estaEnEquipo||equipoLleno}>{mensajeBoton}</button>
    );

}