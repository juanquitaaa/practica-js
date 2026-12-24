export default function TarjetaPokemon({ nombre, id, tipos=['desconocido'] }){
    const urlImagen = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
    return (
        <div className='tarjeta'>
            <h2> {nombre} </h2>
            <img 
                src={urlImagen}
                alt={nombre}
            />
            <p>Tipos: {tipos.join(', ')}</p>
        </div>
  );
}