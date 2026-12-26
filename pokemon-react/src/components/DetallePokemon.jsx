export default function DetallePokemon({ pokemon }){
    return (
        <>
            <h2>#{pokemon.id} {pokemon.name}</h2>
            <img src={pokemon.sprites.front_default} alt={pokemon.name}/>
            <p>Tipos: {pokemon.types.map(t => t.type.name).join(', ')}</p>
            <p>Altura: {pokemon.height/10}m Peso: {pokemon.weight/10}kg</p>
        </>        
    );
}