import { useState } from 'react';

export default function FormularioTarea({onAgregar}){

    const [texto, setTexto] = useState('');
    const [error, setError] = useState(false);

    function handleSubmit(e){
        e.preventDefault();
        const textoLimpio = texto.trim();
        if(textoLimpio === ''){
            setError(true);
        } else {
            setError(false);
            setTexto('');
            onAgregar(textoLimpio);
        }
    }

    function handleChange(e){
        setTexto(e.target.value);
    }
    
    return(
        <>
            <form onSubmit={handleSubmit}>
                <input
                    placeholder='Nombre de la tarea'
                    onChange={handleChange}
                    value={texto}
                />
                <button type='submit'>Agregar tarea</button>
            </form>
            {error && <p>La tarea debe tener nombre</p>}
        </>
    );
}