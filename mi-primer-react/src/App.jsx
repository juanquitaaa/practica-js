import TarjetaPokemon from "./components/TarjetaPokemon.jsx";
import Seccion from "./components/Seccion.jsx";
import BotonSaludo from "./components/BotonSaludo.jsx";
import Contador from "./components/Contador.jsx";
import MostrarOcultar from "./components/MostrarOcultar.jsx";
import ListaPokemon from "./components/ListaPokemon.jsx";
import Equipo from "./components/Equipo.jsx";
import Entrenador from "./components/Entrenador.jsx";

const miEquipo = [
  { id: 25, nombre: "Pikachu", tipos: ["eléctrico"] },
  { id: 1, nombre: "Bulbasaur", tipos: ["planta", "veneno"] },
  { id: 6, nombre: "Charizard", tipos: ["fuego", "volador"] },
  { id: 94, nombre: "Gengar", tipos: ["fantasma", "veneno"] },
];

const persona = {
  nombre: 'Juanca',
  imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png'
};


function Saludo(){
  return (
    <>
      <h2> Hola buenas </h2>
    </>
  );
}

function App() {
  return (
    <>
      <h1> Proyecto React Pokemon </h1>
      <p> Soy el {persona.nombre} escribiendo mi primer react</p>  
      <p> Hoy día estamos a {new Date().toLocaleDateString()}</p>
      <p style={{ backgroundColor: 'red', color: 'white' }}>Tengo estilo</p>
        
      <Saludo/>
      <BotonSaludo mensaje='hola'/>
      <Contador/>
      <MostrarOcultar/>

      <Seccion titulo="Mi equipo">
        {miEquipo.map(pokemon => 
          <TarjetaPokemon 
            key={pokemon.id} 
            nombre={pokemon.nombre} 
            id={pokemon.id} 
            tipos={pokemon.tipos}
          />
        )}
      </Seccion>

      <ListaPokemon/>

      <Entrenador/>

      <Equipo/>

    </>
  );
}

export default App;