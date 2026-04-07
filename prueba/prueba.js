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



// const alumnos = [{nombre:'Ana',nota:8},{nombre:'Luis',nota:4}]

// console.log(resumenNotas(alumnos))


// function resumenNotas(alumnos) {
//   // TU CÓDIGO AQUÍ 👇
//   let objAlumnos = alumnos.reduce((objeto,alumno) => {
//     if (alumno.nota >= 6){
//       if (objeto.aprobados){
//         objeto.aprobados = objeto.aprobados.push(alumno.nombre);
//       }
//       else{
//         objeto.aprobados = [alumno.nombre];
//       }
//     }
//     else if (alumno.nota < 6){
//       if (objeto.reprobados){
//         objeto.reprobados = objeto.reprobados.push(alumno.nombre);
//       }
//       else{
//         objeto.reprobados = [alumno.nombre];
//       }
//     }
//     objeto.promedio = objeto.promedio ? objeto.promedio + alumno.nota : alumno.nota; 
//     return objeto;
//   }, {});
//   objAlumnos.promedio = (objAlumnos.promedio / alumnos.length).toFixed(2);
//   objAlumnos = {
    
//   }
//   return objAlumnos;
// }



/* --------------------------------------------------------------------------
   KATA 3 — Palabras Únicas en Mayúsculas
   Dado un array de strings (posiblemente con duplicados), retorná un array
   con cada palabra única convertida a MAYÚSCULAS, sin repetidas.
   Ej: ['hola','mundo','hola','js'] → ['HOLA','MUNDO','JS']
-------------------------------------------------------------------------- */
// const palabras = ['hola','mundo','hola','js'];

// console.log(unicasEnMayusculas(palabras));

// function unicasEnMayusculas(palabras) {
//   // TU CÓDIGO AQUÍ 👇
//   let palabrasSinDuplicar = palabras.reduce((array,palabra,indexPalabra) => {
//     if(palabras.indexOf(palabra) == indexPalabra){
//       array.push(palabra);
//     }
//     return array
//   },[])
  
//   return palabrasSinDuplicar.map(p => p.toUpperCase());
// }


/* --------------------------------------------------------------------------
   KATA 4 — Top 3 Más Caros
   Dado un array de productos { nombre, precio }, retorná los 3 de mayor
   precio (ordenados de mayor a menor) como array de nombres.
   Ej: retorná ['TV','Laptop','Tablet'] si son los 3 más caros.
-------------------------------------------------------------------------- */
// const productos = [
//   { nombre: "Laptop", precio: 1200 },
//   { nombre: "Mouse", precio: 25 },
//   { nombre: "Teclado", precio: 80 },
//   { nombre: "Monitor", precio: 300 }
// ];

// console.log(top3MasCaros(productos));

// function top3MasCaros(productos) {
//   // TU CÓDIGO AQUÍ 👇
//   let productosCaros = productos.sort((a,b) => b.precio - a.precio)
//   let topTresCaros = productosCaros.reduce((array,producto) => {
//     if (array.length < 3){
//       array.push(producto.nombre);
//     }
//     return array;
//   },[])
//   return topTresCaros;
// }



/* --------------------------------------------------------------------------
   KATA 5 — Usuarios Premium con Descuento
   Dado un array de usuarios { nombre, esPremium, saldo },
   retorná un array con los usuarios premium y su saldo con 10% de descuento
   (saldo con bono aplicado: saldo * 1.1).
   Ej: [{nombre:'Ana',esPremium:true,saldo:100}]
   → [{nombre:'Ana',esPremium:true,saldo:110}]
-------------------------------------------------------------------------- */
// const usuarios = [
//   {nombre:'Ana', esPremium:true, saldo:100},
//   {nombre:'Luis', esPremium:false, saldo:50},
//   {nombre:'Carla', esPremium:true, saldo:200}
// ];

// console.log(bonosPremium(usuarios));

// function bonosPremium(usuarios) {
//   // TU CÓDIGO AQUÍ 👇
//   let filtroPremium = usuarios.filter(u => u.esPremium) 
//   let usuariosPremium = filtroPremium.map(usuario => {
//     usuario.saldo = (usuario.saldo * 1.1).toFixed(2);
//     return usuario;
//   })
//   return usuariosPremium;
// }


/* --------------------------------------------------------------------------
   KATA 6 — Estadísticas de Ventas
   Dado un array de ventas { producto, monto, region },
   retorná un objeto con el total vendido por región.
   Ej: [{producto:'TV',monto:500,region:'norte'},{producto:'Radio',monto:100,region:'norte'},{producto:'PC',monto:800,region:'sur'}]
   → { norte: 600, sur: 800 }
-------------------------------------------------------------------------- */
// const ventas = [
//   {producto:'TV',monto:500,region:'norte'},
//   {producto:'Radio',monto:100,region:'norte'},
//   {producto:'PC',monto:800,region:'sur'}
// ];

// console.log(ventasPorRegion(ventas));

// function ventasPorRegion(ventas) {
//   // TU CÓDIGO AQUÍ 👇
//   return ventas.reduce((objeto,venta) => {
//     let reg = venta.region
//     if(venta.region in objeto){
//       objeto[reg] += venta.monto;
//     }
//     else{
//       objeto[reg] = venta.monto;
//     }
//     return objeto
//   },{})
// }


// -------------------------------------------------------------------------- */

// const productos = [
//   {nombre:'tornillo', stock:22, minimo:10},
//   {nombre:'clavo', stock:0, minimo:5},
//   {nombre:'tuerca', stock:8, minimo:10},
//   {nombre:'martillo', stock:1, minimo:2},
//   {nombre:'destornillador', stock:0, minimo:4},
//   {nombre:'arandela', stock:1, minimo:10}
// ];

// console.log(inventarioCritico(productos));

// function inventarioCritico(productos) {
//   // TU CÓDIGO AQUÍ 👇
//   let filtroMinimoStock = productos.filter(producto => producto.stock < producto.minimo).sort((a,b) => a.nombre.localeCompare(b.nombre));
//   return filtroMinimoStock.map(producto => (producto.nombre).toUpperCase())
// }

// const empleados = [
//   { nombre: "Ana", departamento: "Ventas", salario: 1200, activo: false },
//   { nombre: "Luis", departamento: "Marketing", salario: 1500, activo: false },
//   { nombre: "Carla", departamento: "tecnología", salario: 2000, activo: true },
//   { nombre: "Pedro", departamento: "tecnología", salario: 1300, activo: true },
//   { nombre: "Sofia", departamento: "tecnología", salario: 1800, activo: false }
// ];

// console.log(salarioPromedioTech(empleados))

// function salarioPromedioTech(empleados) {
//   let filtroEmpleados = empleados.filter(e => e.activo && e.departamento == 'tecnología');
//   console.log('filtroEmpleados')
//   console.log(filtroEmpleados)
//   let salarios = filtroEmpleados.reduce((salarios,empleado) => salarios += empleado.salario,0);
//   console.log('salarios')
//   console.log(salarios)
//   let salariosPromedio = Number((salarios / filtroEmpleados.length).toFixed(2))
//   if (salariosPromedio){
//    return salariosPromedio;
//   }
//   else{
//    return 0;
//   }
// }
// const jugadores = [
//   { nombre: "Juan", puntos: 150, activo: true },
//   { nombre: "Maria", puntos: 200, activo: true },
//   { nombre: "Lucas", puntos: 90, activo: false },
//   { nombre: "Sofia", puntos: 300, activo: true },
//   { nombre: "Pedro", puntos: 120, activo: false }
// ];

// console.log(rankingJugadores(jugadores))

// function rankingJugadores(jugadores) {
//   // TU CÓDIGO AQUÍ 👇
//   let ordenPuntos = jugadores.filter(j => j.activo).sort((a,b) => b.puntos - a.puntos)
//   let top = ordenPuntos.reduce((array,jugador,indice) => {
//     if(array.length < 3){
//       // let top = indice + 1
//       array.push(`${indice+1}. ${jugador.nombre} - ${jugador.puntos} pts`)
//     }
//     return array;
//   },[])
//   return top;
// }
const historial = ['JS', 'css', 'JS', 'JS', '','JS', 'nodE', 'html', 'html', 'html', 'CSS', 'node', 'html']

console.log(limpiarHistorial(historial))

function limpiarHistorial(historial) {
  // TU CÓDIGO AQUÍ 👇

  let historialMinuscula = historial.map(e => e.toLowerCase())
  let historialLimpio = historialMinuscula.reduce((array,busqueda,indice) => {
    if (historialMinuscula.indexOf(busqueda) == indice){
      if(busqueda){
        array.push(busqueda);
      }
    }
    return array;
  },[]).sort((a,b) => a.localeCompare(b))
  return historialLimpio;
}