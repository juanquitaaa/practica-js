//Constructores para objetos vacios

let user1 = new Object();
let user2 = {}; //sintaxis de "objeto literal"

let user3 = {
    name: "Jhon",
    age: 30
};

//Acceso a las propiedades del objeto
console.log(user3.name);
console.log(user3.age);

//Se crea una propiedad
user3.isAdmin = true;
console.log(user3);

//Para eliminar una propiedad
delete user3.age
console.log(user3)

//Las claves con mas de una palabra deben ir en un string y la ultima propiedad puede terminar con una ,
let user = {
  name: "John",
  age: 30,
  "likes birds": true,  // Las claves con más de una palabra deben ir entre comillas
};

//Esto da un error de sintaxis
//user.likes birds = true;

let user4 = {};

//Asigna
user4["like birds"] = true;
console.log(user4)
delete user4["like birds"];

//Se puede pedir un dato al usuario y crear un objeto con este de la siguiente manera
let fruta = "Manzana";
let fruta1 = 'Pera';

let mochila = {
    [fruta]: 5
}

//Tambien se pudo haber hecho
let mochila1 = {};
mochila1[fruta1] = 5;

//Se puede retornar en funciones
function makeUser(name, age){
    return {
        name: name,
        age: age
    }
}

let user5 = makeUser('Jhon', 20);
console.log(user5)

//Mismo pero se puede escribir mas facil name: name y age: age
function makeUser1(name, age){
    return {
        name,
        age
    }
}

user5 = makeUser('Juan', 21);
console.log(user5);

//Ser facil ver si una propiedad no exista, simplemente se devolvera undefined
let prueba = {};
console.log(prueba.algunaPropiedad);

//El operador in tambien sirve "key" in object
let prueba1 = {name: "Jhon", age: 20};

console.log("age" in prueba1);
console.log("aaa" in prueba1)

let key = "name"

console.log(key in prueba1);

//Para recorrer los objetos
for(key in prueba1){
    console.log(key);
    console.log(prueba1[key]);
}

//Las llaves numericas se ordenan, los demas vienen en el orden que uno le da
let codes = {
  "49": "Germany",
  "41": "Switzerland",
  "44": "Great Britain",
  // ..,
  "1": "USA"
};

for (let code in codes) {
  console.log(code); // 1, 41, 44, 49
}

console.log(prueba1["name"]);