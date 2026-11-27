// ==========================================================
// 1. Creación y acceso a objetos
// ==========================================================
{
  // Crear el objeto persona con sus propiedades iniciales
  const persona = {
    nombre: "Ana",
    edad: 28,
    trabajo: "Ingeniera"
  };

  // Acceder a las propiedades usando notación de punto
  console.log("Nombre:", persona.nombre);
  console.log("Edad:", persona.edad);

  // Modificar el objeto: añadir pais y eliminar trabajo
  persona.pais = "España";
  delete persona.trabajo;

  // Imprimir el objeto completo tras las modificaciones
  console.log("Objeto modificado:", persona);

  // Acceder a la propiedad edad usando notación de corchetes
  console.log("Edad (corchetes):", persona["edad"]);
}
