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

console.log(producto.nombre);
const campo = "categoria";
console.log(producto[campo]);
console.log(producto.proveedor.nombre)

//Paso 3 

producto.precio = 9000
producto.color = "azul"

//Paso 4

  console.log(producto.describir());
  console.log("stock" in producto);
  console.log(producto.descuento);

  //Paso 5

  for (const clave in producto){
    if (typeof producto[clave] === "function" || typeof producto[clave] === "object"){
      continue;
    };
    console.log(`${clave}: ${producto[clave]}`);
  };


  //Paso 6

  const alias = producto;
  alias.stock = 5;
  console.log(producto.stock);