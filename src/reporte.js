const Datos = require("./datos");
const {
    valorVenta,
    totalVendidoM,
    unidadesVendidasM,
    ventaMayor,
    ticketPromedio,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia
} = require("./analitica");

const objDatos = new Datos();
const ventas = objDatos.ventas;

function formatoPesos(valor) {
    return `$ ${Math.round(valor).toLocaleString("es-CO")}`;
}

function mostrarResumen(titulo, listaVentas) {
    console.log(`\n==================================================`);
    console.log(` ${titulo}`);
    console.log(`==================================================`);

    if (listaVentas.length === 0) {
        console.log("Estado:          Sin ventas registradas en este periodo.");
        console.log(`Total vendido:   ${formatoPesos(0)}`);
        console.log(`Unidades:        0`);
        console.log(`Ticket promedio: ${formatoPesos(0)}`);
        return;
    }

    const total = totalVendidoM(listaVentas);
    const unidades = unidadesVendidasM(listaVentas);
    const promedio = ticketPromedio(listaVentas);
    const mayor = ventaMayor(listaVentas);

    console.log(`Registros:       ${listaVentas.length}`);
    console.log(`Total vendido:   ${formatoPesos(total)}`);
    console.log(`Unidades:        ${unidades}`);
    console.log(`Ticket promedio: ${formatoPesos(promedio)}`);
    if (mayor) {
        console.log(
            `Venta mayor:     ID #${mayor.id} - ${mayor.producto} (${formatoPesos(valorVenta(mayor))})`
        );
    }
}

console.log("**************************************************");
console.log("      INFORME DE ANALÍTICA - CAFÉ ORIGEN v0.1     ");
console.log("**************************************************");

mostrarResumen("1. RESUMEN GENERAL", ventas);

console.log(`\n==================================================`);
console.log(` 2. VENTAS POR CIUDAD`);
console.log(`==================================================`);
const resumenCiudades = totalPorCiudad(ventas);
const tablaCiudades = Object.entries(resumenCiudades).map(([ciudad, total]) => ({
    Ciudad: ciudad,
    "Total Vendido": formatoPesos(total)
}));
console.table(tablaCiudades);

console.log(`\n==================================================`);
console.log(` 3. UNIDADES POR PRODUCTO`);
console.log(`==================================================`);
const resumenUnidades = unidadesPorProducto(ventas);
const tablaUnidades = Object.entries(resumenUnidades).map(([producto, unidades]) => ({
    Producto: producto,
    "Unidades Vendidas": unidades
}));
console.table(tablaUnidades);

console.log(`\n==================================================`);
console.log(` 4. TOP 3 PRODUCTOS POR VALOR`);
console.log(`==================================================`);
const top3 = topProductosPorValor(ventas, 3).map((item, index) => ({
    Puesto: index + 1,
    Producto: item.producto,
    "Ingresos Generados": formatoPesos(item.ingresos)
}));
console.table(top3);

mostrarResumen("5A. DÍA CON VENTAS (2026-09-01)", ventasDelDia(ventas, "2026-09-01"));
mostrarResumen("5B. DÍA SIN VENTAS (2026-09-10)", ventasDelDia(ventas, "2026-09-10"));

console.log("\n**************************************************");
console.log("              FIN DEL REPORTE v0.1                ");
console.log("**************************************************");