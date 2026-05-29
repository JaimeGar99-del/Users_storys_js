// Creación de objetos individuales de productos
const producto1 = {
    id: "PROD1",
    nombre: "Teclado Mecánico",
    precio: 49.99
};

const producto2 = {
    id: "PROD2",
    nombre: "Mouse Inalámbrico",
    precio: 25.50
};

const producto3 = {
    id: "PROD3",
    nombre: "Monitor Gamer",
    precio: 189.90
};

// Creación de un Set con números que incluye repetidos
const numerosLista = [5, 10, 5, 20, 10, 30, 20, 40];
const misNumeros = new Set(numerosLista);

console.log("Lista original con repetidos:", numerosLista);
console.log("Contenido del Set (valores únicos):", misNumeros);

// Agrega un elemento al Set
misNumeros.add(50);
console.log("Set después de agregar el 50:", misNumeros);

// Verifica si existe un elemento en el Set
const tieneTreinta = misNumeros.has(30);
console.log("¿El Set contiene el número 30?: " + tieneTreinta);

// Elimina un elemento del Set
misNumeros.delete(10);
console.log("Set después de eliminar el 10:", misNumeros);

// Recorre el Set usando un bucle for...of
console.log("Recorriendo el Set con un bucle for...of:");
for (const numero of misNumeros) {
    console.log("Valor del Set: " + numero);
}

// Creación de un Map para categorías y productos
const categoriasMap = new Map();
categoriasMap.set("Periféricos", "Teclado Mecánico");
categoriasMap.set("Accesorios", "Mouse Inalámbrico");
categoriasMap.set("Pantallas", "Monitor Gamer");

console.log("Contenido del Map de categorías:", categoriasMap);

// Recorre el objeto usando for...in
console.log("Iterando sobre las propiedades de producto1 usando for...in:");
for (const propiedad in producto1) {
    console.log(propiedad + ": " + producto1[propiedad]);
}

// Recorre el Set usando for...of
console.log("Iterando sobre el Set usando for...of:");
for (const valor of misNumeros) {
    console.log("Número único: " + valor);
}

// Recorre el Map usando forEach
console.log("Iterando sobre el Map usando forEach():");
categoriasMap.forEach(function(valor, clave) {
    console.log("Categoría (clave): " + clave + " | Producto (valor): " + valor);
});

// Demostración de métodos Object.keys, Object.values y Object.entries
console.log("Claves de producto1 (Object.keys):", Object.keys(producto1));
console.log("Valores de producto1 (Object.values):", Object.values(producto1));
console.log("Entradas de producto1 (Object.entries):", Object.entries(producto1));

// Función para validar si un producto tiene datos correctos
function validarProducto(producto) {
    if (producto.id === undefined || producto.id === "") {
        console.error("Error: El producto no tiene un ID válido.");
        return false;
    }
    if (producto.nombre === undefined || producto.nombre === "") {
        console.error("Error: El producto no tiene un nombre válido.");
        return false;
    }
    if (producto.precio === undefined || isNaN(producto.precio) || producto.precio <= 0) {
        console.error("Error: El producto no tiene un precio válido.");
        return false;
    }
    return true;
}

// Pruebas de validación en consola
console.log("--- PRUEBAS DE VALIDACIÓN ---");
console.log("Validando producto1:", validarProducto(producto1));
console.log("Validando producto2:", validarProducto(producto2));
console.log("Validando producto3:", validarProducto(producto3));

// Ejemplo de producto incorrecto para la prueba de error
const productoInvalido = {
    id: "",
    nombre: "Producto Fallido",
    precio: -5
};
console.log("Validando producto inválido:", validarProducto(productoInvalido));
