import { useState, useEffect } from 'react';

const ULTIMO_ID = 1025;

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
                const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
                if(!respuesta.ok) { throw new Error("No se pudo obtener el pokemon"); }
                const datos = await respuesta.json();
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
        <>
            <h2>{`#${id} ${pokemon.name}`}</h2>
            <img src={pokemon.sprites.front_default} alt={pokemon.name}/>
        </>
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