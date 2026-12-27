import NavegadorPokemon from "../components/NavegadorPokemon";
import useTitulo from "../hooks/useTitulo";

export default function PaginaPokedex(){
    useTitulo('Pokedex');
    return (
        <>
            <h2>Pokedex</h2>
            <NavegadorPokemon/>
        </>
    );
}