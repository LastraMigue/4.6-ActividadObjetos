// ==========================================================
// 8. Encapsulación con Propiedades Privadas
// ==========================================================
{
  class CajaFuerte {
    #codigo; // Propiedad privada, solo accesible dentro de la clase

    // Constructor: recibe propietario (público) y codigoInicial (privado)
    constructor(propietario, codigoInicial) {
      this.propietario = propietario;
      this.#codigo = codigoInicial;
    }

    // Método público: retorna el código secreto
    verCodigo() {
      return this.#codigo;
    }

    // Método público: cambia el código solo si el nuevo tiene 4 dígitos
    cambiarCodigo(nuevoCodigo) {
      const textoCodigo = String(nuevoCodigo);
      if (textoCodigo.length === 4 && !isNaN(nuevoCodigo)) {
        this.#codigo = nuevoCodigo;
        return true;
      }
      console.log("Código no válido: debe tener 4 dígitos.");
      return false;
    }
  }

  // Crear objeto miCaja con propietario "Ana" y código 1234
  const miCaja = new CajaFuerte("Ana", 1234);
  console.log("Código inicial:", miCaja.verCodigo());

  // Cambiar el código a 5678
  miCaja.cambiarCodigo(5678);
  console.log("Código tras cambiarlo a 5678:", miCaja.verCodigo());

  // Intento con código inválido (menos de 4 dígitos)
  miCaja.cambiarCodigo(99);
  console.log("Código tras intento inválido:", miCaja.verCodigo());

  // Intentar acceder directamente a #codigo desde fuera de la clase:
  // Si descomentamos la siguiente línea, JavaScript lanza un SyntaxError porque es privada:
  // console.log(miCaja.#codigo);
  console.log("miCaja.codigo (propiedad pública no existente):", miCaja.codigo);
}
