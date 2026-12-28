export default function MiembroPokemon({pokemon, onQuitar}){
    return (
            <li>
                <h3>{pokemon.nombre}</h3>
                <img src={pokemon.sprite} alt={pokemon.nombre}></img>
                <p>Tipos: {pokemon.tipos.join(', ')}</p>
                <button type='button' onClick={()=>onQuitar(pokemon.id)}>Quitar del equipo</button>
            </li>
    );
}