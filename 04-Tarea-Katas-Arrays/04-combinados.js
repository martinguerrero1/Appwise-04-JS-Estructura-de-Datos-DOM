/* ==========================================================================
   04 — Katas Combinadas | 10 Katas nivel Senior
   Cada función combina map + filter + reduce de forma encadenada.
   ⚠️  Prohibido usar bucles for/while. Solo métodos de array.
========================================================================== */

/* --------------------------------------------------------------------------
   KATA 1 — Ticket de Compra
   Dado un array de productos { nombre, precio, cantidad, disponible },
   retorná el total a pagar sumando solo los disponibles (precio * cantidad).
   Ej: [{nombre:'TV',precio:500,cantidad:1,disponible:true},
        {nombre:'Cable',precio:50,cantidad:2,disponible:false}]
   → 500
-------------------------------------------------------------------------- */
function ticketCompra(productos) {
  // TU CÓDIGO AQUÍ 👇
  let productosDisponibles = productos.filter((producto => producto.disponible)); //filtro por disponibilidad
  let montoFinal = productosDisponibles.reduce((importeFinal,producto) => importeFinal = importeFinal + (producto.cantidad * producto.precio), 0); //sumo precio * cantidad
  return montoFinal
}

/* --------------------------------------------------------------------------
   KATA 2 — Resumen de Notas
   Dado un array de alumnos { nombre, nota }, retorná un objeto:
   { aprobados: [...nombres], reprobados: [...nombres], promedio: N }
   Aprobado si nota >= 6. Promedio redondeado a 2 decimales.
   Ej: [{nombre:'Ana',nota:8},{nombre:'Luis',nota:4}]
   → { aprobados: ['Ana'], reprobados: ['Luis'], promedio: 6 }
-------------------------------------------------------------------------- */
function resumenNotas(alumnos) {
  // TU CÓDIGO AQUÍ 👇
  let objAlumnos = alumnos.reduce((objeto,alumno) => {
    if (alumno.nota >= 6){
      if (objeto.aprobados){
        objeto.aprobados.push(alumno.nombre);
      }
      else{
        objeto.aprobados = [alumno.nombre];
      }
    }
    else if (alumno.nota < 6){
      if (objeto.reprobados){
        objeto.reprobados.push(alumno.nombre);
      }
      else{
        objeto.reprobados = [alumno.nombre];
      }
    }
    objeto.promedio = objeto.promedio ? objeto.promedio + alumno.nota : alumno.nota;
    return objeto;
  }, {});
  objAlumnos.promedio = Number((objAlumnos.promedio / alumnos.length).toFixed(2));
  return objAlumnos;
}

/* --------------------------------------------------------------------------
   KATA 3 — Palabras Únicas en Mayúsculas
   Dado un array de strings (posiblemente con duplicados), retorná un array
   con cada palabra única convertida a MAYÚSCULAS, sin repetidas.
   Ej: ['hola','mundo','hola','js'] → ['HOLA','MUNDO','JS']
-------------------------------------------------------------------------- */
function unicasEnMayusculas(palabras) {
  // TU CÓDIGO AQUÍ 👇
  let palabrasSinDuplicar = palabras.reduce((array,palabra,indexPalabra) => {
    if(palabras.indexOf(palabra) == indexPalabra){
      array.push(palabra);
    }
    return array
  },[])
  
  return palabrasSinDuplicar.map(p => p.toUpperCase());
}

/* --------------------------------------------------------------------------
   KATA 4 — Top 3 Más Caros
   Dado un array de productos { nombre, precio }, retorná los 3 de mayor
   precio (ordenados de mayor a menor) como array de nombres.
   Ej: retorná ['TV','Laptop','Tablet'] si son los 3 más caros.
-------------------------------------------------------------------------- */
function top3MasCaros(productos) {
  // TU CÓDIGO AQUÍ 👇
  let productosCaros = productos.sort((a,b) => b.precio - a.precio)
  let topTresCaros = productosCaros.reduce((array,producto) => {
    if (array.length < 3){
      array.push(producto.nombre);
    }
    return array;
  },[])
  return topTresCaros;
}

/* --------------------------------------------------------------------------
   KATA 5 — Usuarios Premium con Descuento
   Dado un array de usuarios { nombre, esPremium, saldo },
   retorná un array con los usuarios premium y su saldo con 10% de descuento
   (saldo con bono aplicado: saldo * 1.1).
   Ej: [{nombre:'Ana',esPremium:true,saldo:100}]
   → [{nombre:'Ana',esPremium:true,saldo:110}]
-------------------------------------------------------------------------- */
function bonosPremium(usuarios) {
  // TU CÓDIGO AQUÍ 👇
  let filtroPremium = usuarios.filter(u => u.esPremium) 
  let usuariosPremium = filtroPremium.map(usuario => {
    usuario.saldo = Number((usuario.saldo * 1.1).toFixed(2));
    return usuario;
  })
  return usuariosPremium;
}

/* --------------------------------------------------------------------------
   KATA 6 — Estadísticas de Ventas
   Dado un array de ventas { producto, monto, region },
   retorná un objeto con el total vendido por región.
   Ej: [{producto:'TV',monto:500,region:'norte'},{producto:'Radio',monto:100,region:'norte'},{producto:'PC',monto:800,region:'sur'}]
   → { norte: 600, sur: 800 }
-------------------------------------------------------------------------- */
function ventasPorRegion(ventas) {
  // TU CÓDIGO AQUÍ 👇
  return ventas.reduce((objeto,venta) => {
    let reg = venta.region
    if(venta.region in objeto){
      objeto[reg] += venta.monto;
    }
    else{
      objeto[reg] = venta.monto;
    }
    return objeto
  },{})
}

/* --------------------------------------------------------------------------
   KATA 7 — Inventario Crítico
   Dado un array de productos { nombre, stock, minimo },
   retorná los nombres de los productos cuyo stock sea menor al mínimo,
   en MAYÚSCULAS y ordenados alfabéticamente.
   Ej: [{nombre:'tornillo',stock:2,minimo:10},{nombre:'clavo',stock:20,minimo:5}]
   → ['TORNILLO']
-------------------------------------------------------------------------- */
function inventarioCritico(productos) {
  // TU CÓDIGO AQUÍ 👇
  let filtroMinimoStock = productos.filter(producto => producto.stock < producto.minimo).sort((a,b) => a.nombre.localeCompare(b.nombre));
  return filtroMinimoStock.map(producto => (producto.nombre).toUpperCase())
}

/* --------------------------------------------------------------------------
   KATA 8 — Historial de Búsqueda Limpio
   Dado un array de strings (historial), retorná un array sin duplicados,
   sin strings vacíos y con cada término en minúsculas, ordenado
   alfabéticamente.
   Ej: ['JS', 'css', 'JS', '', 'html', 'CSS']
   → ['css', 'html', 'js']
-------------------------------------------------------------------------- */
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

/* --------------------------------------------------------------------------
   KATA 9 — Ranking de Jugadores
   Dado un array de jugadores { nombre, puntos, activo },
   retorná el TOP 3 de jugadores ACTIVOS con más puntos como array de strings
   en formato "N. nombre — puntos pts".
   Ej: "1. Mario — 980 pts"
-------------------------------------------------------------------------- */
function rankingJugadores(jugadores) {
  // TU CÓDIGO AQUÍ 👇
  let ordenPuntos = jugadores.filter(j => j.activo).sort((a,b) => b.puntos - a.puntos)
  let top = ordenPuntos.reduce((array,jugador,indice) => {
    if(array.length < 3){
      // let top = indice + 1
      array.push(`${indice+1}. ${jugador.nombre} — ${jugador.puntos} pts`)
    }
    return array;
  },[])
  return top;
}

/* --------------------------------------------------------------------------
   KATA 10 — Pipeline de Datos
   Dado un array de empleados { nombre, departamento, salario, activo },
   retorná el salario promedio del departamento "tecnología"
   considerando SOLO los empleados activos.
   Redondeá a 2 decimales. Si no hay empleados activos, retorná 0.
-------------------------------------------------------------------------- */
function salarioPromedioTech(empleados) {
  // TU CÓDIGO AQUÍ 👇
  let filtroEmpleados = empleados.filter(e => e.activo && e.departamento == 'tecnología');
  let salarios = filtroEmpleados.reduce((salarios,empleado) => salarios += empleado.salario,0);
  let salariosPromedio = Number((salarios / filtroEmpleados.length).toFixed(2)) //SACO PROMEDIO, ARREGLO EN 2 DECIMALES Y LO TRANSFORMO A NUMERO CON NUMBER YA QUE TOFIXED LO TRANSFORMA A STRING
  if (salariosPromedio){
   return salariosPromedio;
  }
  else{
   return 0;
  }
}

// 🚨 ¡NO TOCAR ESTA LÍNEA!
module.exports = {
  ticketCompra,
  resumenNotas,
  unicasEnMayusculas,
  top3MasCaros,
  bonosPremium,
  ventasPorRegion,
  inventarioCritico,
  limpiarHistorial,
  rankingJugadores,
  salarioPromedioTech,
};
