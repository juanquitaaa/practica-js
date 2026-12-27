import BuscadorPokemon from "../components/BuscadorPokemon";
import useTitulo from "../hooks/useTitulo";

export default function PaginaBuscador(){
    useTitulo('Buscador');
    return (
        <>
            <h2>Buscador</h2>
            <BuscadorPokemon/>
        </>
    );
}