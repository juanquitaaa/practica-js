import { useState } from 'react';

export default function MostrarOcultar(){
    const [visible, setVisible] = useState(true);
    function handleClick(){
        setVisible(!visible);
    }
    return(
        <>
            {visible ? <p>Ahora me ves</p>: null}
            <button onClick={handleClick} type='button'>{visible ? 'Ocultar': 'Mostrar'}</button>
        </>
    );
}