const Datos= require("./datos");
const { totalVentas, ventaMayor, unidadesVendidas, ticketPromedio, ventasCiudad, bubblesort,unidadesPorProducto,topProductosPorValor, totalVendidoM, unidadesVendidasM,ventasPorCiudadM, totalPorCiudad, normalizarCiudad } = require("./analitica");
const objDatos= new Datos();

const ventas = objDatos.ventas;

console.log("Registros:", ventas.length);
console.log("Primero:", ventas[0]);
console.log("Ultimo:", ventas[ventas.length-1]);
console.log("Producto en la posicion 4:", ventas[4].producto);
console.table(ventas)

console.log("Total de ventas:", totalVentas(ventas));
console.log("Venta mayor:", ventaMayor(ventas));
console.log("Unidades vendidas:", unidadesVendidas(ventas));
console.log("Ticket promedio:", ticketPromedio(ventas));
console.log("Total ventas en Medellín:", ventasCiudad(ventas, "MedelLin"));
console.log("Total ventas en Cali:", ventasCiudad(ventas, "CAli"));
console.log("Total ventas en Bogotá:", ventasCiudad(ventas, "BogotA"));
console.log("Total ventas en Pereira:", ventasCiudad(ventas, "pereirA"));
console.log("top 3 productos mas vendidos", topProductosPorValor(ventas));
console.log("unidades vendidos", unidadesPorProducto(ventas));
console.log("Top ventas por ciudad: ", totalPorCiudad(ventas));
const array_num=[]

array_num.push(3,2,7,1,8,2,34,5,6,32,34,12,565,2354,0);

array_num.splice(2,1);

console.log("Array organizado:", bubblesort(array_num));


