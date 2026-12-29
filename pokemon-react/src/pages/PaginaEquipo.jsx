import { TAMANO_MAXIMO_EQUIPO } from "../constantes";
import { Link } from 'react-router';
import MiembroPokemon from "../components/MiembroPokemon";
import useTitulo from "../hooks/useTitulo";

export default function PaginaEquipo({equipo, onQuitar}){
    
    useTitulo('Equipo');

    let contenido = <>
                        <p>No hay pokemones en el equipo</p>
                        <Link to='/'>Ir al buscador</Link>
                    </>

    if(equipo.length>0){
        contenido = <ul className="lista-equipo">{equipo.map(pokemon => <MiembroPokemon pokemon={pokemon} onQuitar={onQuitar} key={pokemon.id}/>)}</ul>;
    }

    return (
        <>
            <h2>Mi equipo</h2>
            <p>Tamaño de equipo: {equipo.length}/{TAMANO_MAXIMO_EQUIPO}</p>
            {contenido}
        </>
    );
}