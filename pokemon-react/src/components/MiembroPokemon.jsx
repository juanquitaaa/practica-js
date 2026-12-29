import { Link } from "react-router";
import EtiquetasTipo from './EtiquetasTipo';

export default function MiembroPokemon({pokemon, onQuitar}){
    return (
            <li className="tarjeta">
                <h3>{pokemon.nombre}</h3>
                <img src={pokemon.sprite} alt={pokemon.nombre}></img>
                <EtiquetasTipo tipos={pokemon.tipos} />
                <Link to={`/pokemon/${pokemon.nombre}`}>Detalle de {pokemon.nombre}</Link>
                <button type='button' onClick={()=>onQuitar(pokemon.id)}>Quitar del equipo</button>
            </li>
    );
}