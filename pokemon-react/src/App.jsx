import { Routes, Route, NavLink } from 'react-router';
import { useEffect, useState } from 'react';
import { TAMANO_MAXIMO_EQUIPO } from './constantes';
import './App.css';
import PaginaBuscador from './pages/PaginaBuscador';
import PaginaEquipo from './pages/PaginaEquipo';
import PaginaPokedex from './pages/PaginaPokedex';
import PaginaNoEncontrada from './pages/PaginaNoEncontrada'
import PaginaDetallePokemon from './pages/PaginaDetallePokemon';

const CLAVE_EQUIPO = 'equipo-pokemon';

function cargarEquipo(){
  const itemEquipo = localStorage.getItem(CLAVE_EQUIPO);
  if(itemEquipo === null){
    return [];
  }
  try{
    const equipo = JSON.parse(itemEquipo);
    if(!Array.isArray(equipo)){
      return [];
    }
    return equipo;
  } catch(error){
    return [];
  }
}

function App() {

  const [equipo, setEquipo] = useState(cargarEquipo);

  useEffect(()=>{
    localStorage.setItem(CLAVE_EQUIPO, JSON.stringify(equipo));
  },[equipo]);

  function handleAgregar(pokemon){
    if(equipo.length >= TAMANO_MAXIMO_EQUIPO){
      return;
    }
    if(equipo.some(pokemonEquipo => pokemonEquipo.id === pokemon.id)){
      return;
    }
    const pokemonNuevo = {
      id: pokemon.id,
      nombre: pokemon.name,
      sprite: pokemon.sprites.front_default,
      tipos: pokemon.types.map(t=>t.type.name)
    }
    setEquipo([...equipo, pokemonNuevo]);
  }

  function handleQuitar(id){
    setEquipo(equipo.filter(pokemon => pokemon.id!==id));
  }

  return (
    <>
      <h1>Mi equipo pokémon</h1>
      <nav>
        <NavLink to='/'>Buscador</NavLink>
        <NavLink to='/equipo'>Mi equipo</NavLink>
        <NavLink to='/pokedex'>Pokedex</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<PaginaBuscador equipo={equipo} onAgregar={handleAgregar}/>} />
        <Route path="/equipo" element={<PaginaEquipo equipo={equipo} onQuitar={handleQuitar}/>} />
        <Route path="/pokedex" element={<PaginaPokedex/>} />
        <Route path='*' element={<PaginaNoEncontrada/>} />
        <Route path="/pokemon/:nombre" element={<PaginaDetallePokemon equipo={equipo} onAgregar={handleAgregar}/>} />
      </Routes>
    </>
  );
}

export default App
