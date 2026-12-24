const pokemones = [
  { id: 1, nombre: "Bulbasaur" },
  { id: 4, nombre: "Charmander" },
  { id: 7, nombre: "Squirtle" },
  { id: 25, nombre: "Pikachu" },
  { id: 133, nombre: "Eevee" },
  { id: 143, nombre: "Snorlax" },
];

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