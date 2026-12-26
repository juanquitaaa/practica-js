import { useState, useEffect } from 'react';
import { obtenerPokemon, ULTIMO_ID } from '../api/pokeapi';
import DetallePokemon from './DetallePokemon';

export default function NavegadorPokemon(){

    const [pokemon, setPokemon] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [id, setId] = useState(1);

    useEffect(() => {

        let ignorar = false;

        async function cargarPokemon(){
            try{
                setCargando(true);
                setError(null);
                const datos = await obtenerPokemon(id);
                if(!ignorar){
                    setPokemon(datos);
                }
            } catch (error) {
                if(!ignorar){
                    setError(error.message);
                }
            } finally {
                if(!ignorar){
                    setCargando(false);
                }
            }
        }

        cargarPokemon();

        return () => {
            ignorar = true;
        };

    }, [id]);

    function handleAnterior(){
        setId(id-1);
    }

    function handleSiguiente(){
        setId(id+1);
    }

    let contenido;

    if (cargando) {
        contenido = <p>Cargando... #{id}</p>;
    } else if (error) {
        contenido = <p>{error}</p>;
    } else {
        contenido = (
            <DetallePokemon pokemon={pokemon}/>
        );
    }

    return (
        <>
            {contenido}
            <button type='button' onClick={handleAnterior} disabled={id === 1}>Anterior</button>
            <button type='button' onClick={handleSiguiente} disabled={id === ULTIMO_ID}>Siguiente</button>  
        </>
    );
}