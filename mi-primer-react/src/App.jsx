const persona = {
  nombre: 'Juanca',
  imagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/257.png'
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
      <img 
        src={persona.imagen}
        alt='Blaziken'
      />
        
      <Saludo/>
      <Saludo/>
      <Saludo/>
    </>
  );
}

export default App;