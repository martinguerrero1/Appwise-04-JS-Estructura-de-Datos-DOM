/* ==========================================================================
   03 — Katas de .reduce() | 10 Katas de Acumulación
   Completá cada función usando OBLIGATORIAMENTE .reduce().
   ⚠️  NO uses bucles for/while ni .forEach().
========================================================================== */

/* --------------------------------------------------------------------------
   KATA 1 — La Caja Registradora
   Dado un array de números (precios), retorná la suma total.
   Ej: [10, 20, 30] → 60
-------------------------------------------------------------------------- */
function sumarTotal(numeros) {
  // TU CÓDIGO AQUÍ 👇
  let total = numeros.reduce((acc, precio) => acc + precio, 0);
  return total;
}

/* --------------------------------------------------------------------------
   KATA 2 — El Producto
   Dado un array de números, retorná la multiplicación de todos entre sí.
   Ej: [2, 3, 4] → 24
-------------------------------------------------------------------------- */
function multiplicarTodo(numeros) {
  // TU CÓDIGO AQUÍ 👇
  let total = numeros.reduce((acc, precio) => acc * precio, 1);
  return total;
}

/* -------------------------------------------------------------------------- DIFICIL (TUVE QUE CORROBORAR CON IA)
   KATA 3 — El Mayor
   Dado un array de números, retorná el valor máximo usando .reduce().
   (No vale Math.max con spread)
   Ej: [3, 7, 1, 9, 4] → 9
-------------------------------------------------------------------------- */ 
function encontrarMaximo(numeros) {
  // TU CÓDIGO AQUÍ 👇
  let total = numeros.reduce((acumulacion, numeroActual) => numeroActual > acumulacion ? numeroActual : acumulacion); 
  //SI NUMERO ES MAYOR QUE "MAYOR", ENTONCES QUE RETORNE NUMERO, SINO, QUE RETORNE EL MAYOR PARA LA SIG VUELTA, 
  // de esta manera va a retornar siempre el mas grande, ya sea el numero que pasó (acumulacion) o el numero que se está recorriendo (numero)
  //Importante que en este caso no haya valor default para la acumulacion, asi unicamente compara los valores de el array
  return total;
}

/* -------------------------------------------------------------------------- DIFICIL (HICE CON IA)
   KATA 4 — Contar Ocurrencias
   Dado un array de strings, retorná un objeto que cuente cuántas veces
   aparece cada string.
   Ej: ['a','b','a','c','b','a'] → { a: 3, b: 2, c: 1 }
-------------------------------------------------------------------------- */
function contarOcurrencias(arr) {
  // TU CÓDIGO AQUÍ 👇
  let contadorStrings = arr.reduce((contador,letra) => {
    contador[letra] = contador[letra] ? contador[letra] + 1 : 1; //CONTADOR ES UN OBJETO. ESTOY DEFINIENDO O ACTUALIZANDO LA KEY "letra" con el valor que tiene esa key, y si no lo tiene, al ser "undefined" le otorgo yo el valor 1.
    return contador;
  }, {}) 
  return contadorStrings;
}

/* --------------------------------------------------------------------------
   KATA 5 — Aplanar Array (flatten)
   Dado un array de arrays, retorná todos los elementos en un array plano.
   Ej: [[1,2],[3,4],[5]] → [1, 2, 3, 4, 5]
-------------------------------------------------------------------------- */
function aplanar(arrayDeArrays) {
  // TU CÓDIGO AQUÍ 👇
  let arrayPlano = arrayDeArrays.reduce((arrayFinal, array) => {
    array.forEach((element) => {      //recorro los sub-arrays para pushear uno por uno al arrayFinal
      arrayFinal.push(element)
    });
    return arrayFinal;
  }, [])
  return arrayPlano;
}

/* --------------------------------------------------------------------------
   KATA 6 — Total del Carrito con Objetos
   Dado un array de objetos { nombre, precio, cantidad }, retorná el importe
   total sumando precio * cantidad de cada item.
   Ej: [{nombre:'TV',precio:500,cantidad:2}] → 1000
-------------------------------------------------------------------------- */
function totalCarrito(items) {
  // TU CÓDIGO AQUÍ 👇
  let importeFinal = items.reduce((importe,item) => {
    return importe = importe + (item['precio'] * item['cantidad'])    //el importe suma el precio del item que se esta trabajando multiplicado por su cantidad
  }, 0);
  return importeFinal;
}

/* --------------------------------------------------------------------------
   KATA 7 — Agrupar por Categoría
   Dado un array de objetos { nombre, categoria }, retorná un objeto donde
   cada clave es una categoría y su valor es un array con los nombres.
   Ej: [{nombre:'Manzana',categoria:'fruta'},{nombre:'TV',categoria:'electro'}]
       → { fruta: ['Manzana'], electro: ['TV'] }
-------------------------------------------------------------------------- */
function agruparPorCategoria(productos) {
  // TU CÓDIGO AQUÍ 👇
  let objetoCategorizado = productos.reduce((objeto,producto) => {
    if (objeto[producto.categoria]){  //si existe valor para esa key
      objeto[producto.categoria].push(producto.nombre); //entonces agrega otro elemento
    } 
    else{ //sino existe valor para esa key
      objeto[producto.categoria] = []; //entonces crea el valor (que seria un array vacio por el momento)
      objeto[producto.categoria].push(producto.nombre) //y le agrega el primer elemento que corresponde a la key
    }
    return objeto;
  },{})
  return objetoCategorizado;
}

/* --------------------------------------------------------------------------
   KATA 8 — Promedio
   Dado un array de números, retorná el promedio (media aritmética).
   Redondeá a 2 decimales con Math.round(n * 100) / 100.
   Ej: [10, 20, 30] → 20
-------------------------------------------------------------------------- */
function promedio(numeros) {
  // TU CÓDIGO AQUÍ 👇
  let promedio = numeros.reduce((acumulacion, numero) => acumulacion = acumulacion + numero, 0) / numeros.length; //se realiza una acumulacion de suma de los numeros y luego se divide por la cantidad de datos para sacar el promedio
  promedio = Math.round(promedio * 100) / 100; //redondeo
  return promedio;
}

/* --------------------------------------------------------------------------
   KATA 9 — Construir String desde Array
   Dado un array de palabras, construí una oración uniéndolas con espacio
   usando reduce (sin usar .join()).
   Ej: ['Hola','Mundo','JS'] → 'Hola Mundo JS'
-------------------------------------------------------------------------- */
function construirOracion(palabras) {
  // TU CÓDIGO AQUÍ 👇
  return palabras.reduce((cadena,palabra) => cadena = cadena ? `${cadena} ${palabra}` : `${palabra}`,"");       
  //si cadena es truthy concatena lo anterior + la palabra, si es falsy solo la palabra 
}

/* --------------------------------------------------------------------------
   KATA 10 — Balance de Cuenta
   Dado un array de transacciones { tipo: 'ingreso'|'egreso', monto },
   calculá el saldo final. Los ingresos suman, los egresos restan.
   Ej: [{tipo:'ingreso',monto:1000},{tipo:'egreso',monto:300}] → 700
-------------------------------------------------------------------------- */
function calcularBalance(transacciones) {
  // TU CÓDIGO AQUÍ 👇
  return transacciones.reduce((saldoFinal,transaccion) => {
    if (transaccion['tipo'] === 'ingreso') {              //si es un ingreso.. 
      saldoFinal = saldoFinal + transaccion['monto'];     //se suma al saldofinal
    }
    else if (transaccion['tipo'] === 'egreso') {          //si es un egreso...
      saldoFinal = saldoFinal - transaccion['monto'];     //se resta al saldofinal
    }
    return saldoFinal;
  }, 0)
}

// 🚨 ¡NO TOCAR ESTA LÍNEA!
module.exports = {
  sumarTotal,
  multiplicarTodo,
  encontrarMaximo,
  contarOcurrencias,
  aplanar,
  totalCarrito,
  agruparPorCategoria,
  promedio,
  construirOracion,
  calcularBalance,
};
