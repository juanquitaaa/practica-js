const productos = [
  { nombre: "Café", precio: 1500, categoria: "bebida", stock: 10 },
  { nombre: "Té", precio: 1200, categoria: "bebida", stock: 0 },
  { nombre: "Empanada", precio: 2500, categoria: "comida", stock: 5 },
  { nombre: "Sopaipilla", precio: 500, categoria: "comida", stock: 20 },
  { nombre: "Jugo", precio: 1800, categoria: "bebida", stock: 3 },
];

const nombres = productos.map(item => {
    return item.nombre;
});

console.log(nombres);

const precios = productos.map(item => {
    return `${item.nombre} - $${item.precio}`;
});

console.log(precios);

const tienenStock = productos.filter(item => {
    return item.stock>0;
});

console.log(tienenStock);

const bebidasBaratas = productos.filter(item => {

    if(item.categoria === 'bebida'){

        if(item.precio < 1600){
            return true;
        } else {
            return false;
        }

    } else {
        return false;
    }

});

console.log(bebidasBaratas);

const empanada = productos.find(item => item.nombre == 'Empanada');
const pizza = productos.find(item => item.nombre == 'Pizza');

console.log(empanada);
console.log(pizza);

const f1 = productos
.filter(item => {
    return (item.stock > 0 && item.categoria === 'comida');
})
.map(item => {
    return item.nombre;
});

console.log(f1);

const productosIVA = productos.map(item => {
    const nombre = item.nombre;
    const precioConIVA = item.precio*1.19;
    const categoria = item.categoria;
    const stock = item.stock;
    return {nombre, precioConIVA, categoria, stock};
});

console.log(productos);
console.log(productosIVA);

//Lo siguiente lo hace en pocas lineas, copia todas las propiedades
const productosIVA1 = productos.map(item => ({
  ...item,                          // copia nombre, precio, categoria, stock
  precioConIva: item.precio * 1.19, // y agrega (o sobrescribe) esta
}));

//Atajito rapido
console.log(pizza?.precio); // undefined, sin error