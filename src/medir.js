const Datos = require("./datos");
const { generarVentas } = require("./generador");
const {
    primeraVentaContada,
    totalVendidoContado,
    ventaMayorContada,
    totalPorCiudadContado,
    clientesRecurrentes
} = require("./analitica");

// 1. Medición de operaciones básicas (MiniReto anterior)
const tamanos = [100, 1000, 10000, 100000];
const resultados = [];

for (const n of tamanos) {
    const datosPrueba = generarVentas(n);

    const contPrimera = { operaciones: 0 };
    primeraVentaContada(datosPrueba, contPrimera);

    const contTotal = { operaciones: 0 };
    totalVendidoContado(datosPrueba, contTotal);

    const contMayor = { operaciones: 0 };
    ventaMayorContada(datosPrueba, contMayor);

    const contCiudad = { operaciones: 0 };
    totalPorCiudadContado(datosPrueba, contCiudad);

    resultados.push({
        "Tamaño (n)": n,
        "primeraVenta O(1)": contPrimera.operaciones,
        "totalVendido O(n)": contTotal.operaciones,
        "ventaMayor O(n)": contMayor.operaciones,
        "totalPorCiudad O(n)": contCiudad.operaciones
    });
}

console.log("=== CRECIMIENTO DE OPERACIONES POR TAMAÑO DE ENTRADA ===");
console.table(resultados);

// 2. Verificación de clientesRecurrentes con los 12 datos del Día 1
console.log("\n=== VERIFICACIÓN CLIENTES RECURRENTES (DÍA 1) ===");
const objDatos = new Datos();
const recurrentesDia1 = clientesRecurrentes(objDatos.ventas);
console.log("Resultado Día 1:", recurrentesDia1);
console.log(
    "Estado:",
    JSON.stringify(recurrentesDia1) === JSON.stringify(["C01", "C02", "C03"]) ? "OK" : "ERROR"
);

// 3. Medición de tiempo real de clientesRecurrentes con console.time / console.timeEnd
console.log("\n=== MEDICIÓN DE TIEMPO: clientesRecurrentes O(n²) ===");
const tamanosDuplicados = [1000, 2000, 4000, 8000, 16000];
const tiemposMedidos = [];

for (const n of tamanosDuplicados) {
    const muestra = generarVentas(n);
    const etiqueta = `Tiempo n=${n}`;

    const inicio = performance.now();
    console.time(etiqueta);
    clientesRecurrentes(muestra);
    console.timeEnd(etiqueta);
    const fin = performance.now();

    tiemposMedidos.push({ n, ms: fin - inicio });
}

// 4. Estimación para 100.000 y 1.000.000 basada en la medición de n = 16.000
const base = tiemposMedidos[tiemposMedidos.length - 1]; // n = 16.000
const factor100k = Math.pow(100000 / base.n, 2);
const factor1M = Math.pow(1000000 / base.n, 2);

const est100kMs = base.ms * factor100k;
const est1MMs = base.ms * factor1M;

console.log("\n=== ESTIMACIÓN CUADRÁTICA DESDE n = 16.000 ===");
console.log(`Estimación para n = 100.000: ${(est100kMs / 1000).toFixed(2)} segundos`);
console.log(`Estimación para n = 1.000.000: ${(est1MMs / 1000).toFixed(2)} segundos (${(est1MMs / 60000).toFixed(2)} minutos)`);

// Ejecutar n = 100.000 solo si la estimación es menor a 2 minutos (120.000 ms)
if (est100kMs < 120000) {
    console.log("\nLa estimación para 100.000 es menor a 2 minutos. Ejecutando prueba real...");
    const muestra100k = generarVentas(100000);
    console.time("Tiempo real n=100000");
    clientesRecurrentes(muestra100k);
    console.timeEnd("Tiempo real n=100000");
}

// 5. Medición consolidada de funciones para n = 10.000 (Soporte para RENDIMIENTO.md)
console.log("\n=== MEDICIÓN DE TIEMPOS PARA RENDIMIENTO.md (n = 10.000) ===");
const {
    totalVentas,
    totalVendidoM,
    ventaMayor,
    unidadesVendidas,
    unidadesVendidasM,
    ticketPromedio,
    ventasCiudad,
    totalCiudadUnaPasada,
    ventasPorCiudadM,
    totalCiudadCadena,
    ventasDelDia,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    bubblesort
} = require("./analitica");

const muestra10kRendimiento = generarVentas(10000);
const arregloNumeros10k = muestra10kRendimiento.map(v => v.precio);

function medirTiempo(nombre, fn) {
    const t0 = performance.now();
    fn();
    const t1 = performance.now();
    return { Función: nombre, "Tiempo (ms)": Number((t1 - t0).toFixed(3)) };
}

const tabla10k = [
    medirTiempo("totalVentas", () => totalVentas(muestra10kRendimiento)),
    medirTiempo("totalVendidoM", () => totalVendidoM(muestra10kRendimiento)),
    medirTiempo("ventaMayor", () => ventaMayor(muestra10kRendimiento)),
    medirTiempo("unidadesVendidas", () => unidadesVendidas(muestra10kRendimiento)),
    medirTiempo("unidadesVendidasM", () => unidadesVendidasM(muestra10kRendimiento)),
    medirTiempo("ticketPromedio", () => ticketPromedio(muestra10kRendimiento)),
    medirTiempo("ventasCiudad", () => ventasCiudad(muestra10kRendimiento, "Medellín")),
    medirTiempo("totalCiudadUnaPasada", () => totalCiudadUnaPasada(muestra10kRendimiento, "Medellín")),
    medirTiempo("ventasPorCiudadM", () => ventasPorCiudadM(muestra10kRendimiento, "Medellín")),
    medirTiempo("totalCiudadCadena", () => totalCiudadCadena(muestra10kRendimiento, "Medellín")),
    medirTiempo("ventasDelDia", () => ventasDelDia(muestra10kRendimiento, "2026-09-01")),
    medirTiempo("totalPorCiudad", () => totalPorCiudad(muestra10kRendimiento)),
    medirTiempo("unidadesPorProducto", () => unidadesPorProducto(muestra10kRendimiento)),
    medirTiempo("topProductosPorValor", () => topProductosPorValor(muestra10kRendimiento, 3)),
    medirTiempo("bubblesort", () => bubblesort(arregloNumeros10k)),
    medirTiempo("clientesRecurrentes", () => clientesRecurrentes(muestra10kRendimiento))
];

console.table(tabla10k);

// 6. Benchmark clientes recurrentes: Original O(n²) vs Set O(n) vs Map O(n)
console.log("\n=== BENCHMARK CLIENTES RECURRENTES (1.000, 10.000 y 100.000 VENTAS) ===");
const {
    clientesRecurrentesSet,
    clientesRecurrentesMap
} = require("./analitica");

const tamanosBenchmark = [1000, 10000, 100000];
const tablaBenchmark = [];

for (const n of tamanosBenchmark) {
    const datosBench = generarVentas(n);

    // 1. Original O(n²)
    console.time(`Original n=${n}`);
    const t0Orig = performance.now();
    clientesRecurrentes(datosBench);
    const t1Orig = performance.now();
    console.timeEnd(`Original n=${n}`);

    // 2. Versión Set O(n)
    console.time(`Set n=${n}`);
    const t0Set = performance.now();
    clientesRecurrentesSet(datosBench);
    const t1Set = performance.now();
    console.timeEnd(`Set n=${n}`);

    // 3. Versión Map O(n)
    console.time(`Map n=${n}`);
    const t0Map = performance.now();
    clientesRecurrentesMap(datosBench);
    const t1Map = performance.now();
    console.timeEnd(`Map n=${n}`);

    tablaBenchmark.push({
        "Tamaño (n)": n,
        "Original O(n²) [ms]": Number((t1Orig - t0Orig).toFixed(3)),
        "Set O(n) [ms]": Number((t1Set - t0Set).toFixed(3)),
        "Map O(n) [ms]": Number((t1Map - t0Map).toFixed(3))
    });
}

console.table(tablaBenchmark);

// 7. Benchmark mejorSemanaBruta O(n*k) vs mejorSemana O(n) con 100.000 días al azar
console.log("\n=== BENCHMARK MEJOR SEMANA (100.000 DÍAS AL AZAR) ===");
const { mejorSemanaBruta, mejorSemana } = require("./analitica");

const dias100k = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 600) + 200);

// Comparación con k = 7
const t0B7 = performance.now();
const resB7 = mejorSemanaBruta(dias100k, 7);
const t1B7 = performance.now();

const t0V7 = performance.now();
const resV7 = mejorSemana(dias100k, 7);
const t1V7 = performance.now();

// Comparación con ventana amplia k = 2.000 para notar el impacto de k
const t0B2k = performance.now();
const resB2k = mejorSemanaBruta(dias100k, 2000);
const t1B2k = performance.now();

const t0V2k = performance.now();
const resV2k = mejorSemana(dias100k, 2000);
const t1V2k = performance.now();

console.table([
    {
        Prueba: "100.000 días (k = 7)",
        "Bruta O(n*k) [ms]": Number((t1B7 - t0B7).toFixed(3)),
        "Ventana O(n) [ms]": Number((t1V7 - t0V7).toFixed(3)),
        Coinciden: JSON.stringify(resB7) === JSON.stringify(resV7) ? "OK" : "DIFERENTE"
    },
    {
        Prueba: "100.000 días (k = 2.000)",
        "Bruta O(n*k) [ms]": Number((t1B2k - t0B2k).toFixed(3)),
        "Ventana O(n) [ms]": Number((t1V2k - t0V2k).toFixed(3)),
        Coinciden: JSON.stringify(resB2k) === JSON.stringify(resV2k) ? "OK" : "DIFERENTE"
    }
]);