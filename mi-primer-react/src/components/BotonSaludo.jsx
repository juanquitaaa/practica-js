export default function BotonSaludo({mensaje}){
    function handleClick(){
        console.log(mensaje);
    }
    return(
        <button onClick={handleClick} type='button'>
            Saludar
        </button>
    )
}