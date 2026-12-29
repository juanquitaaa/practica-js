import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { obtenerPokemon } from "../api/pokeapi";
import { Link } from 'react-router';
import DetallePokemon from "../components/DetallePokemon";
import useTitulo from "../hooks/useTitulo";
import BotonAgregarEquipo from "../components/BotonAgregarEquipo";

export default function PaginaDetallePokemon({equipo, onAgregar}){

    const { nombre } = useParams();

    const [pokemon, setPokemon] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    let titulo;

    if(cargando){
        titulo = 'Cargando...';
    } else if(error){
        titulo = error;
    } else {
        titulo = nombre;
    }

    useTitulo(titulo);

    useEffect(()=>{

        let ignorar = false;

        async function cargarPokemon(){
            try{
                setError(null);
                setCargando(true);
                setPokemon(null);
                const datos = await obtenerPokemon(nombre);
                if(!ignorar){
                    setPokemon(datos);
                }
            } catch(error){
                if(!ignorar){
                    setError(error.message);
                }
            } finally{
                if(!ignorar){
                    setCargando(false);
                }
            }
        }

        cargarPokemon();

        return () => {
            ignorar = true;
        };

    }, [nombre])

    let contenido = null;

    if(cargando){
        contenido = <p>Cargando....</p>
    } else if(error){
        contenido = <p>{error}</p>
    } else {
        contenido = 
        <>
            <DetallePokemon pokemon={pokemon}/>
            <BotonAgregarEquipo equipo={equipo} pokemon={pokemon} onAgregar={onAgregar}/>
        </>    
    }

    return (
        <>
            <h2>{nombre}</h2>
            {contenido}
            <Link to='/pokedex'>Volver a la pokedex</Link>
        </>
    );
}