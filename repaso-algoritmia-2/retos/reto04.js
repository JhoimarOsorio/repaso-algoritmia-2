//Paso 1
const producto = {
  codigo: "P-001",
  nombre: "Cuaderno argollado",
  precio: 8500,
  stock: 12,
  categoria: "cuadernos",
  proveedor: {
    nombre: "Distribuidora Norte",
    telefono: "604 444 1234",
  },
  describir() {
    return `${this.nombre} (${this.codigo}) - $${this.precio} - ${this.stock} uds`;
  },
};

//Paso 2
console.log(producto.nombre)
const campo = "categoria"