// ==========================================================
// 6. Conversión de objetos a valores primitivos (toString)
// ==========================================================
{
  const cuentaBancaria = {
    saldo: 1000,
    // toString se llama automáticamente cuando el objeto se convierte a string
    toString() {
      return `Saldo: ${this.saldo} EUR`;
    }
  };

  // console.log(objeto) muestra la estructura; al convertirlo a string usa toString()
  console.log(String(cuentaBancaria));
  console.log(`${cuentaBancaria}`);
  console.log("Concatenación: " + cuentaBancaria);
}
