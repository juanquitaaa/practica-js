import { useState } from 'react';
import { pokemones } from '../data/pokemones.js';

const TAMANO_MAXIMO_EQUIPO = 6;

export default function Equipo(){
    const [equipo, setEquipo] = useState([]);
    const equipoLleno = equipo.length >= TAMANO_MAXIMO_EQUIPO;
    function handleAgregar(pokemon){
        const nuevoEquipo = [...equipo, pokemon];
        setEquipo(nuevoEquipo);
    }
    function handleQuitar(idPokemon){
        const nuevoEquipo = equipo.filter(pokemon => pokemon.id !== idPokemon);
        setEquipo(nuevoEquipo);
    }
    const listaDisponibles = pokemones.map(pokemon => {
        const estaEnEquipo = equipo.some(pokemonEnEquipo => pokemonEnEquipo.id === pokemon.id);
        return (
                <li key={pokemon.id}>
                    <h4>{pokemon.nombre}</h4>
                    <button type='button' onClick={() => handleAgregar(pokemon)} disabled={estaEnEquipo || equipoLleno}>Agregar</button>
                </li>
            );
        }
    );
    const listaEquipo = equipo.map(pokemon => 
        <li key={pokemon.id}>
            <h4>{pokemon.nombre}</h4>
            <button type='button' onClick={() => handleQuitar(pokemon.id)}>Quitar</button>
        </li>
    )
    return (
        <>
            <ul>{listaDisponibles}</ul>
            <h2>Equipo Actual</h2>
            <p>Tamaño del equipo: {equipo.length}/{TAMANO_MAXIMO_EQUIPO}</p>
            <ul>{listaEquipo}</ul>
        </>
    );
}