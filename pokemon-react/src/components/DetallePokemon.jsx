import EtiquetasTipo from './EtiquetasTipo'

export default function DetallePokemon({ pokemon }){
    return (
        <div className='tarjeta'>
            <h2>#{pokemon.id} {pokemon.name}</h2>
            <img src={pokemon.sprites.front_default} alt={pokemon.name}/>
            <EtiquetasTipo tipos={pokemon.types.map(t => t.type.name)} />
            <p>Altura: {pokemon.height/10}m Peso: {pokemon.weight/10}kg</p> 
        </div>            
    );
}