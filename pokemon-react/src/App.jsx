import { useState } from 'react';
import { useEffect } from 'react';
import './App.css'
import NavegadorPokemon from './components/NavegadorPokemon';
import BuscadorPokemon from './components/BuscadorPokemon';

function App() {
  const [cuenta, setCuenta] = useState(0);

  useEffect(()=>{
   document.title = `Clics: ${cuenta}`; 
   console.log('Efecto ejecutado');
  }, [cuenta])

  function handleSuma(){
    setCuenta(cuenta+1);
  }

  return (
    <>
      <h1>Pokemon</h1>
      <button type='button' onClick={handleSuma}>Suma</button> 
      <NavegadorPokemon/>
      <BuscadorPokemon/>
    </>
  );
}

export default App
