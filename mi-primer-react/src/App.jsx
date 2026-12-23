import TarjetaPokemon from "./components/TarjetaPokemon.jsx";
import Seccion from "./components/Seccion.jsx";
import BotonSaludo from "./components/BotonSaludo.jsx";
import Contador from "./components/Contador.jsx";
import MostrarOcultar from "./components/MostrarOcultar.jsx";

const persona = {
  nombre: 'Juanca',
  imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png'
};


function Saludo(){
  return (
    <>
      <h2> Hola muy buenas tardes </h2>
      <p> Soy el tio Wladimir </p>
    </>
  );
}

function App() {
  return (
    <>
      <h1>{persona.nombre}</h1>
      <p> Soy el {persona.nombre} escribiendo mi primer react y el resultado de 2+2 es {2+2}</p>  
      <p> Hoy día estamos a {new Date().toLocaleDateString()}</p>
      <p style={{ backgroundColor: 'red', color: 'white' }}>Tengo estilo</p>
        
      <Saludo/>
      <BotonSaludo mensaje='hola'/>
      <BotonSaludo mensaje='saludo'/>
      <Contador/>
      <Contador inicial={10}/>
      <MostrarOcultar/>

      <Seccion titulo="Mi equipo">
        <TarjetaPokemon
          nombre='Pikachu'
          id={25}
          tipos={['electrico']}
        />
        <TarjetaPokemon
          nombre='Bulbasaur'
          id={1}
          tipos={['planta', 'veneno']}
        />
        <TarjetaPokemon
          nombre='Charizard'
          id={6}
          tipos={['fuego', 'volador']}
        />
      </Seccion>
    </>
  );
}

export default App;