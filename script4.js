// ==========================================================
// 4. Métodos en objetos y uso de "this"
// ==========================================================
{
  // Constructor: this hace referencia al nuevo objeto creado con new
  function Car(name, model, year) {
    this.name = name;
    this.model = model;
    this.year = year;
  }

  // Crear instancias con new
  const coche1 = new Car("Toyota", "BZ4X", 2024);
  const coche2 = new Car("Tesla", "Model 3", 2022);

  console.log("coche1:", coche1);
  console.log("coche2:", coche2);
  console.log("¿coche1 es instancia de Car?", coche1 instanceof Car);
}
