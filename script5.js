// ==========================================================
// 5. Symbol y claves ocultas
// ==========================================================
{
  // Crear un símbolo y usarlo como clave en el objeto empleado
  const id = Symbol("id");
  const empleado = {
    nombre: "Marta",
    puesto: "Analista"
  };
  empleado[id] = 12345;

  // Acceso directo al valor mediante el símbolo
  console.log("Acceso directo con el símbolo:", empleado[id]);

  // for...in ignora las claves de tipo Symbol
  console.log("Recorrido con for...in (el símbolo NO aparece):");
  for (const clave in empleado) {
    console.log(`  ${clave}: ${empleado[clave]}`);
  }

  // Para recuperar las propiedades Symbol se usa getOwnPropertySymbols
  console.log("Símbolos del objeto:", Object.getOwnPropertySymbols(empleado));
}
