//Paso 1
const nombre = "cuaderno argollado";

const precio = 8500;

let stock = 12;

const disponible = true;

//Paso 2
console.log(`Producto: ${nombre}`);
console.log(`Precio: $${precio}`);
console.log(`Stock: ${stock}unidades`);

//Paso 3
console.log(`typeof nombre: ${typeof nombre}`);
console.log(`typeof precio: ${typeof precio}`);
console.log(`typeof disponible ${typeof disponible}`);

//Paso 4
const cantidad = 3;
const subtotal = precio * cantidad;
const iva = Math.round(subtotal * 0.19);
const total = subtotal + iva;

console.log(`Subtotal: $${subtotal}`);
console.log(`IVA: $${iva}`);
console.log(`Total: $${total}`);

//Paso 5

stock -= cantidad;
console.log(`Stock despues de la venta ${stock}`);

//Paso 6

const cajasCompletas = Math.floor(stock / 5);
const cuadernosSueltos = stock % 5;

console.log(`cajas completas: ${cajasCompletas}`);
console.log(`cuadernos sueltos: ${cuadernosSueltos}`);

//Paso 7

const esclienteFrecuente = true;
const envioGratis = total >= 50000 || esclienteFrecuente;

console.log(`¿Envio gratis?:${envioGratis}`);

//Mi predicción:
// "5" + 3     -> "53"  (el + con un string concatena)
// "5" * 3     -> 15    (el * obliga a convertir "5" a número)
// "8500" === 8500 -> false (distinto tipo: string vs number)

console.log(`"5" + 3 -> ${"5" + 3}`);
console.log(`"5" * 3 -> ${"5" * 3}`);
console.log(`"8500" === 8500 -> ${"8500" === 8500}`);
