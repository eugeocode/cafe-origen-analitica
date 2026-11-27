const { generarVentas } = require("./generador");
const {
    primeraVentaContada,
    totalVendidoContado,
    ventaMayorContada,
    totalPorCiudadContado
} = require("./analitica");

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