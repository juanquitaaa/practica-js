import { Link } from "react-router";

export default function MiembroPokemon({pokemon, onQuitar}){
    return (
            <li>
                <h3>{pokemon.nombre}</h3>
                <img src={pokemon.sprite} alt={pokemon.nombre}></img>
                <p>Tipos: {pokemon.tipos.join(', ')}</p>
                <Link to={`/pokemon/${pokemon.nombre}`}>Detalle de {pokemon.nombre}</Link>
                <button type='button' onClick={()=>onQuitar(pokemon.id)}>Quitar del equipo</button>
            </li>
    );
}