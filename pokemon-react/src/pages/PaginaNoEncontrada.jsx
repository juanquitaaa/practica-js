import { Link } from "react-router";
import useTitulo from "../hooks/useTitulo";

export default function PaginaNoEncontrada(){
    useTitulo('Pagina no encontrada');
    return(
        <>
            <h2>Pagina no encontrada</h2>
            <Link to='/'>Volver al buscador</Link>
        </>
    );
}