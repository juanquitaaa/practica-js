import { useState } from 'react';
import { obtenerPokemon, ULTIMO_ID } from '../api/pokeapi';
import { TAMANO_MAXIMO_EQUIPO } from '../constantes';
import DetallePokemon from './DetallePokemon';

function enteroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const TAMANO_HISTORIAL = 5;

export default function BuscadorPokemon({equipo, onAgregar}){

    const [texto, setTexto] = useState('');
    const [pokemon, setPokemon] = useState(null);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(null);
    const [historial, setHistorial] = useState([]);

    async function buscar(nombreOId){

        setCargando(true);
        setError(null);

        try{
            const datos = await obtenerPokemon(nombreOId);
            setPokemon(datos);
            if(historial.some(nombrePokemon => nombrePokemon===datos.name)){
                const preHistorialNuevo = historial.filter(nombrePokemon => nombrePokemon!==datos.name);
                setHistorial([datos.name, ...preHistorialNuevo]);
                return;
            }
            if(historial.length >= TAMANO_HISTORIAL){
                const historialSinUltimo = historial.slice(0,-1);
                setHistorial([datos.name, ...historialSinUltimo]);
            } else {
                setHistorial([datos.name, ...historial]);
            }
        } catch(error) {
            setError(error.message);
            setPokemon(null);
        } finally {
            setCargando(false);
        }
    }

    function handleSubmit(e){
        e.preventDefault();
        const textoLimpio = texto.trim().toLowerCase();
        if(textoLimpio === ''){
            return;
        }
        buscar(textoLimpio);
    }

    function handleChange(e){
        setTexto(e.target.value);
    }

    let contenido = null;

    if (cargando) {
        contenido = <p>Cargando...</p>;
    } else if (error) {
        contenido = <p>{error}</p>;
    } else if(pokemon){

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

        contenido = (
            <>
                <DetallePokemon pokemon={pokemon}/>
                <button type='button' onClick={()=>onAgregar(pokemon)} disabled={estaEnEquipo||equipoLleno}>{mensajeBoton}</button>
            </>
        );      
    }

    return(
        <>
            <form onSubmit={handleSubmit}>
                <input
                    placeholder='Pokemon'
                    value={texto}
                    onChange={handleChange}
                />
                <button type='submit' disabled={cargando}>Buscar</button>
                <button type='button' onClick={()=>buscar(enteroAleatorio(1, ULTIMO_ID))} disabled={cargando}>Aleatorio</button>
            </form>
            {historial.length > 0 && 
                (<div>
                    <h3>Búsquedas recientes</h3>
                    {historial.map(nombrePokemon => 
                        <button type='button' onClick={()=>buscar(nombrePokemon)} disabled={cargando} key={nombrePokemon}>{nombrePokemon}</button>
                    )}
                    <button type='button' onClick={() => setHistorial([])}>Limpiar historial</button>
                </div>)
            }         
            {contenido}
        </>
    );
}