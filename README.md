# 4.6 - Actividad: Objetos y Clases en JavaScript

Este repositorio contiene la resolución práctica de la actividad **4.6 - Objetos y Clases en JavaScript** para el módulo de Desarrollo Web en Entorno Cliente (DAW).

---

## Estructura del Proyecto

- **`index.html`**: Página principal con barra de navegación para ejecutar cada ejercicio de forma dinámica y limpiar la consola automáticamente en cada prueba.
- **`script1.js` - `script8.js`**: Archivos JavaScript independientes que resuelven cada uno de los ejercicios requeridos.
- **`img/`**: Capturas de pantalla con los resultados y salidas obtenidas en la consola del navegador (`1.png` a `8.png`).

---

## Cómo Ejecutar

1. Abre el archivo `index.html` en tu navegador web.
2. Abre la consola de herramientas de desarrollo (**F12** o `Ctrl + Shift + I` -> pestaña **Consola**).
3. Haz clic en cualquiera de los botones de la barra de navegación superior (Ejercicios 1 al 8).
4. La consola se limpiará automáticamente y mostrará la salida del ejercicio seleccionado.

---

## Explicación de los Ejercicios

### Ejercicio 1: Creación y acceso a objetos
- **Objetivo**: Crear un objeto literal `persona` con propiedades (`nombre`, `edad`, `trabajo`).
- **Conceptos aplicados**:
  - Acceso mediante notación de punto (`persona.nombre`, `persona.edad`).
  - Modificación del objeto: adición de nueva propiedad (`persona.pais = "España"`) y eliminación con el operador `delete` (`delete persona.trabajo`).
  - Acceso mediante notación de corchetes (`persona["edad"]`).

![Ejercicio 1](img/1.png)

---

### Ejercicio 2: Bucle forEach
- **Objetivo**: Comprobar la existencia de propiedades y recorrer las claves y valores del objeto `persona`.
- **Conceptos aplicados**:
  - `Object.keys()` junto con `.forEach()` para comprobar si existen las propiedades `nombre` y `apellido`.
  - `Object.entries()` con `.forEach()` y desestructuración `[clave, valor]` para iterar sobre todas las propiedades e imprimirlas por consola.

![Ejercicio 2](img/2.png)

---

### Ejercicio 3: Referencias de objetos y clonación
- **Objetivo**: Demostrar la diferencia entre copia por referencia y clonación superficial de objetos.
- **Conceptos aplicados**:
  - **Copia por referencia**: Al asignar `const usuario2 = usuario1`, ambas variables apuntan al mismo espacio en memoria. Modificar `usuario2.nombre` afecta también a `usuario1`.
  - **Clonación superficial**: Usando `Object.assign({}, usuario1)` se crea un nuevo objeto independiente en memoria. Modificar una propiedad del clon no altera el objeto original.

![Ejercicio 3](img/3.png)

---

### Ejercicio 4: Métodos en objetos y uso de "this"
- **Objetivo**: Crear una función constructora para instanciar objetos.
- **Conceptos aplicados**:
  - Declaración del constructor `function Car(name, model, year)`.
  - Uso de la palabra reservada `this` para asignar las propiedades a la nueva instancia.
  - Creación de instancias con el operador `new` y verificación con `instanceof`.

![Ejercicio 4](img/4.png)

---

### Ejercicio 5: Symbol y claves ocultas
- **Objetivo**: Utilizar un identificador único de tipo `Symbol` como clave en un objeto.
- **Conceptos aplicados**:
  - Creación de un símbolo con `const id = Symbol("id")` y asignación como propiedad computada `empleado[id]`.
  - Demostración de que los bucles `for...in` ignoran las propiedades cuyas claves son símbolos (claves ocultas/no enumerables en bucles estándar).
  - Recuperación de símbolos mediante `Object.getOwnPropertySymbols()`.

![Ejercicio 5](img/5.png)

---

### Ejercicio 6: Conversión de objetos a valores primitivos
- **Objetivo**: Personalizar la representación en texto de un objeto implementando el método `toString()`.
- **Conceptos aplicados**:
  - Definición del método `toString()` dentro del objeto `cuentaBancaria`.
  - Conversión automática a cadena primitiva al utilizar `String(cuentaBancaria)`, interpolación de cadenas (template literals ``${cuentaBancaria}``) o concatenación con el operador `+`.

![Ejercicio 6](img/6.png)

---

### Ejercicio 7: Herencia de Clases
- **Objetivo**: Implementar herencia de clases en ES6 con clase base y clase hija.
- **Conceptos aplicados**:
  - Creación de la clase base `Vehicle` con su constructor y método genérico `move()`.
  - Creación de la clase derivada `Car` usando `extends Vehicle`.
  - Invocación al constructor padre mediante `super(name)`.
  - Sobrescritura de métodos (*method overriding*) para personalizar el comportamiento de `move()`.
  - Adición de métodos propios en la subclase (`info()`).

![Ejercicio 7](img/7.png)

---

### Ejercicio 8: Encapsulación con Propiedades Privadas
- **Objetivo**: Proteger datos internos de una clase mediante campos privados de ES2022.
- **Conceptos aplicados**:
  - Declaración del campo privado `#codigo` dentro de la clase `CajaFuerte`.
  - Métodos públicos de acceso (*getter/setter* manual): `verCodigo()` y `cambiarCodigo(nuevoCodigo)` con validación de longitud (4 dígitos).
  - Verificación de la encapsulación: intentar acceder a `#codigo` directamente desde el exterior produce error sintáctico o no expone el valor privado.

![Ejercicio 8](img/8.png)