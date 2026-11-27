// ==========================================================
// 3. Referencias de objetos y clonación
// ==========================================================
{
  // Crear el objeto usuario1
  const usuario1 = {
    nombre: "Luis",
    edad: 30,
    email: "luis@correo.com"
  };

  // Copia por referencia: usuario2 apunta al mismo objeto que usuario1
  const usuario2 = usuario1;
  usuario2.nombre = "Pedro";

  console.log("Tras modificar usuario2.nombre (referencia):");
  console.log("usuario1:", usuario1); // también cambia porque es el mismo objeto
  console.log("usuario2:", usuario2);
  console.log("¿Son el mismo objeto?", usuario1 === usuario2);

  // Clonación superficial con Object.assign: crea un objeto nuevo
  const clon = Object.assign({}, usuario1);
  clon.email = "clon@correo.com";

  console.log("Tras modificar el clon (Object.assign):");
  console.log("original:", usuario1); // NO cambia
  console.log("clon:", clon);
  console.log("¿Son el mismo objeto?", usuario1 === clon);
}
