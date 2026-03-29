// const precios = [20, 34, 70, 100];
// let preciosConDescuento = [];



// aplicarDescuento(precios);
// console.table(precios);
// console.table(preciosConDescuento);


// function aplicarDescuento(precios) {
//   // TU CÓDIGO AQUÍ 👇
//   preciosConDescuento = precios.map(precio => precio + ((precio*20)/100));
//   return preciosConDescuento;
// }


// ------------------------------------------------------------------------------------------------------------------------
// ------------------------------------------------------------------------------------------------------------------------

// const productos = [
//   { nombre: "Mouse", precio: 1500, enStock: true },
//   { nombre: "Teclado", precio: 3000, enStock: false },
//   { nombre: "Monitor", precio: 50000, enStock: true }
// ];

// let productosConStock = filtrarDisponibles(productos);

// console.table(productos);
// console.table(productosConStock);


// function filtrarDisponibles(prod) {
//   let prodConStock = prod.filter(producto => producto.enStock === true);
//   return prodConStock;
// }


// ------------------------------------------------------------------------------------------------------------------------
// ------------------------------------------------------------------------------------------------------------------------


// const carrito = [10, 20, 50, 60]

// let total = calcularTotal(carrito)

// console.log(total)

// function calcularTotal(carrito) {
//   let total = carrito.reduce((acumulacion, precio) => acumulacion + precio, 0);
//   return total
// }

// ------------------------------------------------------------------------------------------------------------------------
// ------------------------------------------------------------------------------------------------------------------------

// let fila = ["Martin", "Ignacio", "Juan", "Alejandro"];

// let atendido = llamarAlSiguiente(fila);

// console.log(`Atendiendo a: ${atendido}`);

// function llamarAlSiguiente(fila){
//     let atendido = fila.shift();
//     return atendido;
// }


/* --------------------------------------------------------------------------
   KATA 3 — Nombre Completo
   Dado un array de objetos { nombre, apellido }, retorná un array de strings
   con el nombre completo de cada persona.
   Ej: [{nombre:'Ana',apellido:'Gil'}] → ['Ana Gil']
-------------------------------------------------------------------------- */

// personas = [
//     {nombre:'Ana',apellido:'Gil'},
//     {nombre:'juan',apellido:'asd'}
// ]

// function nombresCompletos(personas) {
//   // TU CÓDIGO AQUÍ 👇
//   let arrayNombreCompleto = personas.map(persona => {
//     return Object.values(persona);
//   });
//   let arrayNombreCompleto2 = arrayNombreCompleto.map(array => )
//   return arrayNombreCompleto;
// }

// console.log(nombresCompletos(personas));


/* --------------------------------------------------------------------------
   KATA 10 — Normalizar Usuarios
   Dado un array de objetos { nombre, edad }, retorná un array donde:
   - nombre esté en MAYÚSCULAS
   - se añada la propiedad esMayor: true si edad >= 18, false si no
   Ej: [{nombre:'ana',edad:20}] → [{nombre:'ANA',edad:20,esMayor:true}]
-------------------------------------------------------------------------- */
// const usuarios = [
//   { nombre: "Ana", edad: 20 },
//   { nombre: "Juan", edad: 11 },
//   { nombre: "Lucia", edad: 30 }
// ]

// function normalizarUsuarios(usuarios) {
//   // TU CÓDIGO AQUÍ 👇
//   let usuariosModificado = usuarios.map(usuario => {
//     return {
//         ...usuario,
//         nombre: usuario.nombre.toUpperCase(),
//         esMayor: usuario.edad >= 18
//     }
//   })
//   return usuariosModificado;
// }

// console.log(normalizarUsuarios(usuarios));




/* --------------------------------------------------------------------------
   KATA 10 — Únicos (sin duplicados)
   Dado un array de números, retorná un array sin valores repetidos
   manteniendo el orden de aparición. Usá .filter() con indexOf.
   Ej: [1, 2, 2, 3, 1, 4] → [1, 2, 3, 4]
-------------------------------------------------------------------------- */
// const numeros = [1, 2, 2, 3, 1, 4];

// console.log(numeros.indexOf(1));


// console.log(sinDuplicados(numeros));

// function sinDuplicados(array) {
//   // TU CÓDIGO AQUÍ 👇
//   let numerosNoDuplicados = array.filter((num,index) => array[array.indexOf(1)] == num);
//   return numerosNoDuplicados;
// }









/* -------------------------------------------------------------------------- DIFICIL (TUVE QUE CORROBORAR CON IA)
   KATA 3 — El Mayor
   Dado un array de números, retorná el valor máximo usando .reduce().
   (No vale Math.max con spread)
   Ej: [3, 7, 1, 9, 4] → 9
-------------------------------------------------------------------------- */ 
const numeros = [3, 7, 1, 9, 4]

console.log(encontrarMaximo(numeros));

function encontrarMaximo(numeros) {
  // TU CÓDIGO AQUÍ 👇
  let total = numeros.reduce((acumulacion, numeroActual) => numeroActual > acumulacion ? numeroActual : acumulacion, 0); 
  //SI NUMERO ES MAYOR QUE "MAYOR", ENTONCES QUE RETORNE NUMERO, SINO, QUE RETORNE EL MAYOR PARA LA SIG VUELTA, 
  // de esta manera va a retornar siempre el mas grande, ya sea el numero que pasó (acumulacion) o el numero que se está recorriendo (numero)
  return total;
}