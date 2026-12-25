import { useState } from 'react';

export default function Entrenador(){
    const [entrenador, setEntrenador] = useState({
        nombre: "Juanca",
        region: "Kanto",
        medallas: 0
    });
    function handleGanarMedalla(){
        setEntrenador({
            ...entrenador,
            medallas:entrenador.medallas + 1
        });
    }
    function handleCambiarNombre(e){
        setEntrenador({
            ...entrenador,
            nombre: e.target.value
        });
    }
    return(
        <>
            <input 
                placeholder='Ingresa tu nombre'
                onChange={handleCambiarNombre}
                value={entrenador.nombre}
            />
            <h2> {entrenador.nombre} </h2>
            <ul>
                <li><p> Region: {entrenador.region} </p></li>
                <li><p> Medallas: {entrenador.medallas} </p></li>
            </ul>
            <button type='button' onClick={handleGanarMedalla}> Ganar Medalla </button>
        </>  
    );
}