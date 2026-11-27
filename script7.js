// ==========================================================
// 7. Herencia de Clases
// ==========================================================
{
  // Clase base: recibe name y tiene un método move() genérico
  class Vehicle {
    constructor(name) {
      this.name = name;
    }

    // Método de la clase base con mensaje genérico
    move() {
      console.log(`${this.name} se está moviendo`);
    }
  }

  // Clase hija: extiende Vehicle, sobrescribe move() y añade info()
  class Car extends Vehicle {
    constructor(name, model) {
      super(name); // Llama al constructor de la clase base Vehicle
      this.model = model;
    }

    // Sobrescribe el método move() de Vehicle
    move() {
      console.log(`${this.name} is Rolling out!`);
    }

    // Método adicional que muestra name y model
    info() {
      console.log(`Name: ${this.name}, Model: ${this.model}`);
    }
  }

  // Crear objeto Car y llamar a sus métodos
  const myCar = new Car("Toyota", "BZ4X");
  myCar.move();
  myCar.info();

  // Comprobar que myCar es también instancia de Vehicle
  console.log("¿myCar es instancia de Vehicle?", myCar instanceof Vehicle);
}
