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

// Paso 4: Verificación de clientesRecurrentes (Original vs Set vs Map)
const {
    clientesRecurrentes,
    clientesRecurrentesSet,
    clientesRecurrentesMap,
    comprasPorCliente
} = require("./analitica");

console.log("\n=== VERIFICACIÓN CLIENTES RECURRENTES (ORIGINAL vs SET vs MAP) ===");

function compararListasClientes(nombrePrueba, datosPrueba) {
    const orig = [...clientesRecurrentes(datosPrueba)].sort();
    const conSet = [...clientesRecurrentesSet(datosPrueba)].sort();
    const conMap = [...clientesRecurrentesMap(datosPrueba)].sort();

    const iguales =
        JSON.stringify(orig) === JSON.stringify(conSet) &&
        JSON.stringify(orig) === JSON.stringify(conMap);

    console.log(`${nombrePrueba} -> Cantidad recurrentes: ${orig.length} | Estado: ${iguales ? "OK" : "DIFERENTE"}`);
}

// Prueba con datos del Día 1 (12 ventas)
compararListasClientes("Día 1 (12 ventas)", ventas);
console.log("Mapa de compras Día 1:", comprasPorCliente(ventas));

// Prueba con 5.000 ventas generadas
const muestra5k = generarVentas(5000);
compararListasClientes("Generador (5.000 ventas)", muestra5k);

// Casos borde: arreglo vacío y sin repetidos
compararListasClientes("Caso borde: arreglo vacío []", []);
compararListasClientes("Caso borde: 1 sola venta", [ventas[0]]);

// Paso 4, 5 y 6: Pruebas de comboRegalo, productoEstrellaPorCiudad y primerClienteUnico
const { catalogo } = require("./catalogo");
const {
    comboRegaloBruta,
    comboRegalo,
    productoEstrellaPorCiudad,
    primerClienteUnico
} = require("./analitica");

console.log("\n=== VERIFICACIÓN CAMPAÑA FIN DE AÑO (COMPLEMENTOS Y FRECUENCIAS) ===");

// 1. Pruebas comboRegalo
const combo87 = comboRegalo(catalogo, 87000);
const combo87Bruta = comboRegaloBruta(catalogo, 87000);
console.log("Combo $87.000 (Map):", combo87);
console.log("Combo $87.000 (Bruta):", combo87Bruta);
const ok87 =
    combo87 &&
    combo87[0].producto === "Origen Huila 500 g" &&
    combo87[1].producto === "Origen Sierra 500 g";
console.log("Validación $87.000:", ok87 ? "OK" : "DIFERENTE");

const combo61 = comboRegalo(catalogo, 61000); // 26.000 + 35.000
console.log("Combo $61.000:", combo61, "| Estado:", combo61 ? "OK" : "DIFERENTE");

const comboSinSolucion = comboRegalo(catalogo, 50000);
console.log("Combo $50.000 (sin solución):", comboSinSolucion, "| Estado:", comboSinSolucion === null ? "OK" : "DIFERENTE");

// 2. Prueba productoEstrellaPorCiudad
const estrellas = productoEstrellaPorCiudad(ventas);
console.log("\nProducto estrella por ciudad (Día 1):", estrellas);
console.log("Caso borde vacío:", productoEstrellaPorCiudad([]));

// 3. Prueba primerClienteUnico
const primerUnico = primerClienteUnico(ventas);
console.log("\nPrimer cliente único (Día 1):", primerUnico, "| Esperado: C04 | Estado:", primerUnico === "C04" ? "OK" : "DIFERENTE");
console.log("Primer cliente único (vacío):", primerClienteUnico([]), "| Estado:", primerClienteUnico([]) === null ? "OK" : "DIFERENTE");

// Paso 4, 5 y 6: Pruebas de mejorSemana y parMasCercano
const {
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano
} = require("./analitica");

console.log("\n=== VERIFICACIÓN VENTANA DESLIZANTE Y DOS PUNTEROS ===");

const ventasDiarias = [
    320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
    480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
    710, 380, 360, 440, 500, 590, 650, 720, 400, 370
];

const semBruta = mejorSemanaBruta(ventasDiarias, 7);
const semDeslizante = mejorSemana(ventasDiarias, 7);

console.log("Mejor semana septiembre (Bruta):", semBruta);
console.log("Mejor semana septiembre (Ventana):", semDeslizante);
console.log(
    "Coincidencia septiembre:",
    JSON.stringify(semBruta) === JSON.stringify(semDeslizante) ? "OK" : "DIFERENTE"
);
console.log("Caso borde k > días:", mejorSemana(ventasDiarias, 40) === null ? "OK" : "DIFERENTE");

// Pruebas de parMasCercano con el catálogo
const par100 = parMasCercano(catalogo, 100000);
console.log("\nPar más cercano a $100.000:", par100);

const par140 = parMasCercano(catalogo, 140000);
console.log("Par más cercano a $140.000:", par140);

const par40 = parMasCercano(catalogo, 40000);
console.log("Par más cercano a $40.000 (sin solución):", par40, "| Estado:", par40 === null ? "OK" : "DIFERENTE");