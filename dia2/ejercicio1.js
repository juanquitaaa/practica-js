const frutas = ["Pera", "Manzana", "Higo"];

console.log(frutas[0], frutas[frutas.length - 1], frutas.at(-1));

frutas.push("Naranja");

console.log(frutas);

console.log(frutas.pop());

for(let fruta of frutas){
    console.log(`Me gusta la ${fruta}`);
}

for(let i=0; i<frutas.length; i++){
    console.log(`${i+1}. ${frutas[i]}`)
}