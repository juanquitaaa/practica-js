import BuscadorPokemon from "../components/BuscadorPokemon";
import useTitulo from "../hooks/useTitulo";

export default function PaginaBuscador({equipo, onAgregar}){
    useTitulo('Buscador');
    return (
        <>
            <h2>Buscador</h2>
            <BuscadorPokemon equipo={equipo} onAgregar={onAgregar}/>
        </>
    );
}