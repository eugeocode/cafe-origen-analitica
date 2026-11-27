const Datos = require("./datos");
const {
    totalVentas,
    totalVendidoM,
    unidadesVendidas,
    unidadesVendidasM,
    ventasCiudad,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor
} = require("./analitica");

const objDatos = new Datos();
const ventas = objDatos.ventas;

// Guardamos una copia serializada para verificar al final que 'ventas' no fue mutado
const estadoInicialVentas = JSON.stringify(ventas);

console.log("=== VERIFICACIÓN: CICLO VS MÉTODO ===");

const resTotalCiclo = totalVentas(ventas);
const resTotalMetodo = totalVendidoM(ventas);
console.log(
    "Total Vendido -> Ciclo:", resTotalCiclo,
    "| Método:", resTotalMetodo,
    "| Estado:", resTotalCiclo === resTotalMetodo ? "OK" : "DIFERENTE"
);

const resUnidadesCiclo = unidadesVendidas(ventas);
const resUnidadesMetodo = unidadesVendidasM(ventas);
console.log(
    "Unidades Vendidas -> Ciclo:", resUnidadesCiclo,
    "| Método:", resUnidadesMetodo,
    "| Estado:", resUnidadesCiclo === resUnidadesMetodo ? "OK" : "DIFERENTE"
);

const ciudadPrueba = "  medellín  ";
const resCiudadCiclo = ventasCiudad(ventas, ciudadPrueba);
const resCiudadMetodo = ventasPorCiudadM(ventas, ciudadPrueba);
console.log(
    `Ventas Ciudad (${ciudadPrueba.trim()}) -> Ciclo:`, resCiudadCiclo,
    "| Método:", resCiudadMetodo,
    "| Estado:", resCiudadCiclo === resCiudadMetodo ? "OK" : "DIFERENTE"
);

console.log("\n=== VERIFICACIÓN DE AGRUPACIONES Y RANKINGS ===");

const resumenCiudades = totalPorCiudad(ventas);
console.log("Total por ciudad:", resumenCiudades);
const ciudadesEsperadas = ["Medellín", "Bogotá", "Cali", "Pereira"];
const clavesCiudades = Object.keys(resumenCiudades);
const ciudadesSinDuplicados =
    clavesCiudades.length === 4 &&
    ciudadesEsperadas.every(c => clavesCiudades.includes(c));
console.log("4 ciudades exactas sin duplicados:", ciudadesSinDuplicados ? "OK" : "DIFERENTE");

// Verificar que cada ciudad en totalPorCiudad coincida con el ciclo ventasCiudad
for (const ciudad of clavesCiudades) {
    const ciclo = ventasCiudad(ventas, ciudad);
    const grupo = resumenCiudades[ciudad];
    console.log(`Consistencia ${ciudad} ->`, ciclo === grupo ? "OK" : "DIFERENTE");
}

console.log("\nUnidades por producto:", unidadesPorProducto(ventas));

const top3 = topProductosPorValor(ventas, 3);
console.log("\nTop 3 productos por valor:", top3);
const top3Valido =
    top3.length === 3 &&
    top3[0].ingresos >= top3[1].ingresos &&
    top3[1].ingresos >= top3[2].ingresos;
console.log("Top 3 ordenado de mayor a menor:", top3Valido ? "OK" : "DIFERENTE");

const sinMutar = JSON.stringify(ventas) === estadoInicialVentas;
console.log("Arreglo original 'ventas' conserva su orden:", sinMutar ? "OK" : "DIFERENTE");