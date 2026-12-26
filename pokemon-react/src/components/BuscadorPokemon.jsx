import { useState } from 'react';
import { obtenerPokemon, ULTIMO_ID } from '../api/pokeapi';
import DetallePokemon from './DetallePokemon';

function enteroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function BuscadorPokemon(){

    const [texto, setTexto] = useState('');
    const [pokemon, setPokemon] = useState(null);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(null);

    async function buscar(nombreOId){
        setCargando(true);
        setError(null);

        try{
            const datos = await obtenerPokemon(nombreOId);
            setPokemon(datos);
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
        contenido = (
            <DetallePokemon pokemon={pokemon}/>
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
            {contenido}
        </>
    );
}