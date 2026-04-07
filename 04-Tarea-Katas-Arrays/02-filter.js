/* ==========================================================================
   02 — Katas de .filter() | 10 Katas de Filtrado
   Completá cada función usando OBLIGATORIAMENTE .filter().
   ⚠️  NO uses bucles for/while — retorná siempre un array nuevo.
========================================================================== */

/* --------------------------------------------------------------------------
   KATA 1 — Solo Adultos
   Dado un array de edades, retorná solo las que sean >= 18.
   Ej: [15, 22, 12, 30] → [22, 30]
-------------------------------------------------------------------------- */
function soloAdultos(edades) {
  // TU CÓDIGO AQUÍ 👇
  let edadesMayores = edades.filter(edad => {
    return edad >= 18;
  })
  return edadesMayores
}

/* --------------------------------------------------------------------------
   KATA 2 — Palabras Largas
   Dado un array de strings, retorná solo los que tengan más de 5 caracteres.
   Ej: ['hola','javascript','css'] → ['javascript']
-------------------------------------------------------------------------- */
function palabrasLargas(palabras) {
  // TU CÓDIGO AQUÍ 👇
  let palabrasCincoCaracteres = palabras.filter(palabra => {
    return palabra.length > 5;
  })
  return palabrasCincoCaracteres;
}

/* --------------------------------------------------------------------------
   KATA 3 — Productos en Stock
   Dado un array de objetos { nombre, enStock }, retorná solo los disponibles.
   Ej: [{nombre:'TV',enStock:true},{nombre:'Radio',enStock:false}] → [{nombre:'TV',enStock:true}]
-------------------------------------------------------------------------- */
function enStock(productos) {
  // TU CÓDIGO AQUÍ 👇
  let stockTrue = productos.filter(producto => {
    return producto.enStock == true;
  })
  return stockTrue
}

/* --------------------------------------------------------------------------
   KATA 4 — Sin Negativos
   Dado un array de números, retorná solo los mayores o iguales a 0.
   Ej: [-3, 0, 5, -1, 8] → [0, 5, 8]
-------------------------------------------------------------------------- */
function sinNegativos(numeros) {
  // TU CÓDIGO AQUÍ 👇
  let numerosMayores = numeros.filter(num => num >= 0)
  return numerosMayores;
}

/* --------------------------------------------------------------------------
   KATA 5 — Emails Válidos
   Dado un array de strings, retorná solo los que contengan '@' y '.'.
   Ej: ['test@mail.com','noesmail','otro@x.co'] → ['test@mail.com','otro@x.co']
-------------------------------------------------------------------------- */
function emailsValidos(emails) {
  // TU CÓDIGO AQUÍ 👇
  let emailsVerificados = emails.filter(email => {
    return email.includes('@') && email.includes('.')
  })
  return emailsVerificados;
}

/* --------------------------------------------------------------------------
   KATA 6 — Números Pares
   Dado un array de números, retorná solo los pares.
   Ej: [1, 2, 3, 4, 5, 6] → [2, 4, 6]
-------------------------------------------------------------------------- */
function solosPares(numeros) {
  // TU CÓDIGO AQUÍ 👇
  let numerosPares = numeros.filter(num => num%2 == 0)
  return numerosPares;
}

/* --------------------------------------------------------------------------
   KATA 7 — Usuarios Activos
   Dado un array de objetos { nombre, activo }, retorná solo los activos.
   Ej: [{nombre:'Ana',activo:true},{nombre:'Luis',activo:false}] → [{nombre:'Ana',activo:true}]
-------------------------------------------------------------------------- */
function usuariosActivos(usuarios) {
  // TU CÓDIGO AQUÍ 👇
  let usuariosActivos = usuarios.filter(usuario => {
    return usuario.activo == true;
  })
  return usuariosActivos;
}

/* --------------------------------------------------------------------------
   KATA 8 — Eliminar Falsy
   Dado un array mixto, retorná solo los valores "truthy"
   (descarta null, undefined, 0, '', false, NaN).
   Ej: [0, 'hola', null, 42, false, 'js'] → ['hola', 42, 'js']
-------------------------------------------------------------------------- */
function eliminarFalsy(arr) {
  // TU CÓDIGO AQUÍ 👇
  let valoresTruthy = arr.filter(elemento => elemento);
  return valoresTruthy;
}

/* --------------------------------------------------------------------------
   KATA 9 — Rango de Precios
   Dado un array de precios y un rango { min, max }, retorná los precios
   que estén dentro del rango (inclusive).
   Ej: ([50,100,200,300], {min:80,max:250}) → [100, 200]
-------------------------------------------------------------------------- */
function filtroPrecio(precios, rango) {
  // TU CÓDIGO AQUÍ 👇
  let preciosFiltrados = precios.filter(precio => {
    return precio >= rango.min && precio <= rango.max;
  })
  return preciosFiltrados;
}

/* --------------------------------------------------------------------------
   KATA 10 — Únicos (sin duplicados)
   Dado un array de números, retorná un array sin valores repetidos
   manteniendo el orden de aparición. Usá .filter() con indexOf.
   Ej: [1, 2, 2, 3, 1, 4] → [1, 2, 3, 4]
-------------------------------------------------------------------------- */
function sinDuplicados(numeros) {
  // TU CÓDIGO AQUÍ 👇
  let numerosNoDuplicados = numeros.filter((num,index) => numeros.indexOf(num) == index) 
  return numerosNoDuplicados;
}

// 🚨 ¡NO TOCAR ESTA LÍNEA!
module.exports = {
  soloAdultos,
  palabrasLargas,
  enStock,
  sinNegativos,
  emailsValidos,
  solosPares,
  usuariosActivos,
  eliminarFalsy,
  filtroPrecio,
  sinDuplicados,
};
