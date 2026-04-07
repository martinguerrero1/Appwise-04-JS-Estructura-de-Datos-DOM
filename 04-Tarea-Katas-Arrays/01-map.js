/* ==========================================================================
   01 — Katas de .map() | 10 Katas de Transformación
   Completá cada función usando OBLIGATORIAMENTE .map().
   ⚠️  NO uses bucles for/while — retorná siempre un array nuevo.
========================================================================== */

/* --------------------------------------------------------------------------
   KATA 1 — Black Friday
   Dado un array de precios, retorná un nuevo array con el 20% de descuento
   aplicado a cada precio.
   Ej: [100, 200, 50] → [80, 160, 40]
-------------------------------------------------------------------------- */
function aplicarDescuento(precios) {
  // TU CÓDIGO AQUÍ 👇
  let descuento = precios.map(precio => { 
    return precio - (precio*20)/100;
  })
  return descuento;
}

/* --------------------------------------------------------------------------
   KATA 2 — Doblar los Números
   Dado un array de números, retorná un array con cada número multiplicado x2.
   Ej: [1, 2, 3] → [2, 4, 6]
-------------------------------------------------------------------------- */
function doblar(numeros) {
  // TU CÓDIGO AQUÍ 👇
  let numerosDoblados = numeros.map(num => {
    return num * 2;
  })
  return numerosDoblados;
}

/* --------------------------------------------------------------------------
   KATA 3 — Nombre Completo
   Dado un array de objetos { nombre, apellido }, retorná un array de strings
   con el nombre completo de cada persona.
   Ej: [{nombre:'Ana',apellido:'Gil'}] → ['Ana Gil']
-------------------------------------------------------------------------- */
function nombresCompletos(personas) {
  // TU CÓDIGO AQUÍ 👇
  let arrayNombreCompleto = personas.map(persona => {
    return `${persona.nombre} ${persona.apellido}`;
  })
  return arrayNombreCompleto;
}

/* --------------------------------------------------------------------------
   KATA 4 — Cuadrados
   Dado un array de números, retorná un array con el cuadrado de cada uno.
   Ej: [2, 3, 4] → [4, 9, 16]
-------------------------------------------------------------------------- */
function cuadrados(numeros) {
  // TU CÓDIGO AQUÍ 👇
  let numerosAlCuadrado = numeros.map(num => {
    return num * num;
  })
  return numerosAlCuadrado;
}

/* --------------------------------------------------------------------------
   KATA 5 — Celsius a Fahrenheit
   Dado un array de temperaturas en Celsius, convertí cada una a Fahrenheit.
   Fórmula: F = C * 9/5 + 32
   Ej: [0, 100] → [32, 212]
-------------------------------------------------------------------------- */
function celsiusAFahrenheit(celsius) {
  // TU CÓDIGO AQUÍ 👇
  const Fahrenheit = celsius.map(gradoCelcius => {
    return gradoCelcius * (9/5) + 32;
  })
  return Fahrenheit;
}

/* --------------------------------------------------------------------------
   KATA 6 — Precios con IVA
   Dado un array de precios sin IVA, retorná un array con IVA incluido (21%).
   Redondeá cada resultado a 2 decimales.
   Ej: [100, 50] → [121, 60.5]
-------------------------------------------------------------------------- */
function agregarIVA(precios) {
  // TU CÓDIGO AQUÍ 👇
  let preciosConIVA = precios.map(precio => {
    return Number((precio + ((precio * 21) / 100)).toFixed(2));
  })
  return preciosConIVA;
}

/* --------------------------------------------------------------------------
   KATA 7 — Etiquetas HTML
   Dado un array de strings, envolvé cada uno en una etiqueta <li>.
   Ej: ['Pan','Leche'] → ['<li>Pan</li>','<li>Leche</li>']
-------------------------------------------------------------------------- */
function envolverEnLi(items) {
  // TU CÓDIGO AQUÍ 👇
  let listedItems = items.map(item => {
    return `<li>${item}</li>`;
  });
  return listedItems;
}

/* --------------------------------------------------------------------------
   KATA 8 — Extractar Propiedad
   Dado un array de objetos producto { nombre, precio, stock },
   retorná un array solo con los nombres.
   Ej: [{nombre:'TV',precio:500,stock:3}] → ['TV']
-------------------------------------------------------------------------- */
function extraerNombres(productos) {
  // TU CÓDIGO AQUÍ 👇
  let nombresProductos = productos.map(producto => {
    return producto.nombre;
  })
  return nombresProductos;
}

/* --------------------------------------------------------------------------
   KATA 9 — Índice Visible
   Dado un array de strings, retorná un array donde cada elemento sea:
   "N. valor" (índice base 1).
   Ej: ['Manzana','Pera'] → ['1. Manzana', '2. Pera']
-------------------------------------------------------------------------- */
function numerarLista(items) {
  // TU CÓDIGO AQUÍ 👇
  let itemsIndices = items.map((item,indice) => {
    return `${indice+1}. ${item}`;
  })
  return itemsIndices;
}

/* --------------------------------------------------------------------------
   KATA 10 — Normalizar Usuarios
   Dado un array de objetos { nombre, edad }, retorná un array donde:
   - nombre esté en MAYÚSCULAS
   - se añada la propiedad esMayor: true si edad >= 18, false si no
   Ej: [{nombre:'ana',edad:20}] → [{nombre:'ANA',edad:20,esMayor:true}]
-------------------------------------------------------------------------- */
function normalizarUsuarios(usuarios) {
  // TU CÓDIGO AQUÍ 👇
  let usuariosModificado = usuarios.map(usuario => {
    return {
        ...usuario,
        nombre: usuario.nombre.toUpperCase(),
        esMayor: usuario.edad >= 18
    }
  })
  return usuariosModificado;
}

// 🚨 ¡NO TOCAR ESTA LÍNEA!
module.exports = {
  aplicarDescuento,
  doblar,
  nombresCompletos,
  cuadrados,
  celsiusAFahrenheit,
  agregarIVA,
  envolverEnLi,
  extraerNombres,
  numerarLista,
  normalizarUsuarios,
};
