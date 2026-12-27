import { Routes, Route, NavLink } from 'react-router';
import './App.css';
import PaginaBuscador from './pages/PaginaBuscador';
import PaginaEquipo from './pages/PaginaEquipo';
import PaginaPokedex from './pages/PaginaPokedex';
import PaginaNoEncontrada from './pages/PaginaNoEncontrada'

function App() {

  return (
    <>
      <h1>Mi equipo pokémon</h1>
      <nav>
        <NavLink to='/'>Buscador</NavLink>
        <NavLink to='/equipo'>Mi equipo</NavLink>
        <NavLink to='/pokedex'>Pokedex</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<PaginaBuscador/>} />
        <Route path="/equipo" element={<PaginaEquipo/>} />
        <Route path="/pokedex" element={<PaginaPokedex/>} />
        <Route path='*' element={<PaginaNoEncontrada/>} />
      </Routes>
    </>
  );
}

export default App
