// ==========================================================
// 2. Bucle forEach
// ==========================================================
{
  // El objeto persona tal y como queda tras el ejercicio 1
  const persona2 = {
    nombre: "Ana",
    edad: 28,
    pais: "España"
  };

  // Comprobar si existe la propiedad 'nombre' usando forEach
  let existeNombre = false;
  Object.keys(persona2).forEach((clave) => {
    if (clave === "nombre") {
      existeNombre = true;
    }
  });
  console.log("¿Existe 'nombre'?", existeNombre);

  // Comprobar si existe la propiedad 'apellido' usando forEach
  let existeApellido = false;
  Object.keys(persona2).forEach((clave) => {
    if (clave === "apellido") {
      existeApellido = true;
    }
  });
  console.log("¿Existe 'apellido'?", existeApellido);

  // Recorrer todas las propiedades con forEach e imprimir clave y valor
  Object.entries(persona2).forEach(([clave, valor]) => {
    console.log(`${clave}: ${valor}`);
  });
}
