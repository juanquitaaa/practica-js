import { useEffect, useState } from 'react';
import { obtenerNombresPorTipo } from '../api/pokeapi';
import { Link } from 'react-router';
import useTitulo from "../hooks/useTitulo";

const TIPOS = [
    {id: 'fire', etiqueta: 'fuego'},
    {id: 'water', etiqueta: 'agua'},
    {id: 'grass', etiqueta: 'planta'},
    {id: 'flying', etiqueta: 'volador'},
    {id: 'shadow', etiqueta: 'sombra'}
];

export default function PaginaPokedex(){

    const [tipo, setTipo] = useState(null);
    const [nombres, setNombres] = useState([]);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(null);

    useTitulo('Pokedex');

    useEffect(() => {

        if(tipo === null){
            return;
        }

        let ignorar = false;
        
        async function cargarNombres(){
            try {
                setCargando(true);
                setError(null);
                const datos = await obtenerNombresPorTipo(tipo);
                if(!ignorar){
                    setNombres(datos);
                }
            } catch(error) {
                if(!ignorar){
                    setError(error.message);
                    setNombres([]);
                }
            } finally {
                if(!ignorar){
                    setCargando(false);
                }
            }
        }

        cargarNombres();
        return () => {
            ignorar = true;
        };

    },[tipo]);

    function handleTipo(idTipo){
        setTipo(idTipo);
    }

    const botonesTipo = TIPOS.map(tipoArray => 
        <button type='button' onClick={()=>handleTipo(tipoArray.id)} key={tipoArray.id} disabled={tipo===tipoArray.id || cargando}>{tipoArray.etiqueta}</button>
    );

    let contenido = null;

    if(tipo === null){
        contenido = <p>Elige un tipo</p>
    } else if(cargando){
        contenido = <p>Cargando...</p>
    } else if(error){
        contenido = <p>{error}</p>;
    } else if(nombres.length === 0){
        contenido = <p>No hay pokemones de este tipo.</p>
    } else {
        const tipoSeleccionado = TIPOS.find(tipoArray => tipoArray.id === tipo);
        const nombresOrdenados = nombres.toSorted();
        contenido = 
        <>
            <h4>{nombres.length} Pokemon de tipo {tipoSeleccionado.etiqueta}</h4>
            <ul className='lista-pokedex'>
                {nombresOrdenados.map(nombre => 
                    <li key={nombre}>
                        <Link to={`/pokemon/${nombre}`}>{nombre}</Link>
                    </li>   
                )}
            </ul>
        </>
    }

    return (
        <>
            <h2>Pokedex</h2>
            {botonesTipo}
            {contenido}
        </>
    );
}