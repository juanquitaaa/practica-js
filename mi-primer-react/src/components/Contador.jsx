import { useState } from 'react';

export default function Contador({ inicial=0 }){
    const [cuenta, setCuenta] = useState(inicial);
    function handleSuma(){
        setCuenta(cuenta+1);
    }
    function handleResta(){
        setCuenta(cuenta-1);
    }
    function handleReiniciar(){
        setCuenta(inicial);
    }
    return(
        <>
            <p>{cuenta}</p>
            <button onClick={handleSuma} type='button'>+</button>
            <button onClick={handleResta} type='button' disabled={cuenta<=0}>-</button>
            <button onClick={handleReiniciar} type='button' disabled={cuenta === inicial}>Reiniciar</button>
        </>
    );
}