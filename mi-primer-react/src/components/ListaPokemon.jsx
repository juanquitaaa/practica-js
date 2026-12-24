import { pokemones } from '../data/pokemones.js';

export default function ListaPokemon(){
    const elementosLista = pokemones
        .filter(pokemon => pokemon.id<10)
        .map(pokemon =>
            <li key={pokemon.id}>
                {pokemon.nombre}
            </li>
    );
    return(
        <ul>{elementosLista}</ul>
    );
}