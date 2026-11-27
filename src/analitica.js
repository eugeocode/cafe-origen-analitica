// ==========================================
// TU CÓDIGO ORIGINAL (INTACTO)
// ==========================================

const NOMBRES_CIUDADES = {
    medellin: "Medellín",
    bogota: "Bogotá",
    cali: "Cali",
    pereira: "Pereira"
};

function valorVenta(ventas) {
    return ventas.cantidad * ventas.precio;
}

function totalVentas(ventas) {
    let total = 0;
    for (let i = 0; i < ventas.length; i++) {
        total += valorVenta(ventas[i]);
    }
    return total;
}

function ventaMayor(ventas) {
    if (ventas.length === 0) return null;
    let mayor = ventas[0];
    for (let i = 1; i < ventas.length; i++) {
        if (valorVenta(ventas[i]) > valorVenta(mayor)) {
            mayor = ventas[i];
        }
    }
    return mayor;
}

function unidadesVendidas(ventas) {
    let totalUnidades = 0;
    for (let i = 0; i < ventas.length; i++) {
        totalUnidades += ventas[i].cantidad;
    }
    return totalUnidades;
}

function ticketPromedio(ventas) {
    if (ventas.length === 0) return 0;
    return totalVentas(ventas) / ventas.length;
}

function ventasCiudad(ventas, ciudad) {
    if (!ciudad) return 0;

    const ciudadBuscada = normalizarCiudad(ciudad);

    let total = 0;
    for (let i = 0; i < ventas.length; i++) {

        const ciudadRegistro = normalizarCiudad(ventas[i].ciudad);

        if (ciudadRegistro === ciudadBuscada) {
            total += valorVenta(ventas[i]);
        }
    }

    return total;
}

function bubblesort(array) {
    const copia = [...array];
    for (let i = 0; i < copia.length - 1; i++) {
        for (let j = 0; j < copia.length - 1 - i; j++) {
            if (copia[j] > copia[j + 1]) {
                [copia[j], copia[j + 1]] = [copia[j + 1], copia[j]];
            }
        }
    }
    return copia;
}

function totalVendidoM(ventas) {
    return ventas.reduce((total, venta) => total + valorVenta(venta), 0);
}

function unidadesVendidasM(ventas) {
    return ventas.reduce((totalUnidades, venta) => totalUnidades + venta.cantidad, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
    if (!ciudad) return 0;

    const ciudadBuscada = normalizarCiudad(ciudad);

    return ventas
        .filter(venta => normalizarCiudad(venta.ciudad) === ciudadBuscada)
        .reduce((total, venta) => total + valorVenta(venta), 0);
}

function normalizarCiudad(ciudad) {
    const clave = ciudad
        .trim()
        .toLocaleLowerCase('es-CO')
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
    return NOMBRES_CIUDADES[clave] || ciudad.trim();
}

function totalPorCiudad(ventas) {
    return ventas.reduce((grupos, venta) => {
        const ciudad = normalizarCiudad(venta.ciudad);
        grupos[ciudad] = (grupos[ciudad] || 0) + valorVenta(venta);
        return grupos;
    }, {});
}

// ==========================================
// FUNCIONES AÑADIDAS EN LOS MINIRETOS
// ==========================================

function unidadesPorProducto(ventas) {
    return ventas.reduce((grupos, venta) => {
        const prod = venta.producto;
        grupos[prod] = (grupos[prod] || 0) + venta.cantidad;
        return grupos;
    }, {});
}

function topProductosPorValor(ventas, k = 3) {
    const ingresosPorProducto = ventas.reduce((grupos, venta) => {
        const prod = venta.producto;
        grupos[prod] = (grupos[prod] || 0) + valorVenta(venta);
        return grupos;
    }, {});

    const listaProductos = [...Object.entries(ingresosPorProducto)].map(
        ([producto, ingresos]) => ({ producto, ingresos })
    );

    return [...listaProductos]
        .sort((a, b) => b.ingresos - a.ingresos)
        .slice(0, k);
}

function ventasDelDia(ventas, fecha) {
    if (!fecha) return [];
    const fechaBuscada = fecha.trim();
    return ventas.filter(venta => venta.fecha === fechaBuscada);
}

function primeraVentaContada(ventas, contador) {
    if (ventas.length === 0) return null;
    contador.operaciones++;
    return ventas[0];
}

function totalVendidoContado(ventas, contador) {
    let total = 0;
    for (let i = 0; i < ventas.length; i++) {
        contador.operaciones++;
        total += valorVenta(ventas[i]);
    }
    return total;
}

function ventaMayorContada(ventas, contador) {
    if (ventas.length === 0) return null;
    let mayor = ventas[0];
    contador.operaciones++;

    for (let i = 1; i < ventas.length; i++) {
        contador.operaciones++;
        contador.operaciones++;
        if (valorVenta(ventas[i]) > valorVenta(mayor)) {
            mayor = ventas[i];
        }
    }
    return mayor;
}

function totalPorCiudadContado(ventas, contador) {
    const grupos = {};
    for (let i = 0; i < ventas.length; i++) {
        contador.operaciones++;
        const ciudad = normalizarCiudad(ventas[i].ciudad);
        grupos[ciudad] = (grupos[ciudad] || 0) + valorVenta(ventas[i]);
    }
    return grupos;
}

function clientesRecurrentes(ventas) {
    const recurrentes = [];
    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (ventas[i].cliente === ventas[j].cliente &&
                !recurrentes.includes(ventas[i].cliente)) {
                recurrentes.push(ventas[i].cliente);
            }
        }
    }
    return recurrentes;
}

function totalCiudadCadena(ventas, ciudad) {
    if (!ciudad) return 0;
    const ciudadBuscada = normalizarCiudad(ciudad);

    return ventas
        .map(venta => ({
            ...venta,
            ciudadNormalizada: normalizarCiudad(venta.ciudad)
        }))
        .filter(venta => venta.ciudadNormalizada === ciudadBuscada)
        .map(venta => valorVenta(venta))
        .reduce((total, valor) => total + valor, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
    if (!ciudad) return 0;
    const ciudadBuscada = normalizarCiudad(ciudad);
    let total = 0;

    for (const venta of ventas) {
        if (normalizarCiudad(venta.ciudad) === ciudadBuscada) {
            total += valorVenta(venta);
        }
    }

    return total;
}

function clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set();

    for (let i = 0; i < ventas.length; i++) {
        const cliente = ventas[i].cliente;
        if (vistos.has(cliente)) {
            recurrentes.add(cliente);
        } else {
            vistos.add(cliente);
        }
    }

    return [...recurrentes];
}

function comprasPorCliente(ventas) {
    const conteo = new Map();

    for (let i = 0; i < ventas.length; i++) {
        const cliente = ventas[i].cliente;
        if (conteo.has(cliente)) {
            conteo.set(cliente, conteo.get(cliente) + 1);
        } else {
            conteo.set(cliente, 1);
        }
    }

    return conteo;
}

function clientesRecurrentesMap(ventas) {
    const conteo = comprasPorCliente(ventas);
    const recurrentes = [];

    for (const [cliente, totalCompras] of conteo.entries()) {
        if (totalCompras > 1) {
            recurrentes.push(cliente);
        }
    }

    return recurrentes;
}

// ==========================================
// CAMPAÑA FIN DE AÑO: COMPLEMENTOS Y FRECUENCIAS
// ==========================================

// Paso 2: Fuerza bruta O(n²) para comboRegalo
function comboRegaloBruta(catalogo, valor) {
    for (let i = 0; i < catalogo.length; i++) {
        for (let j = i + 1; j < catalogo.length; j++) {
            if (catalogo[i].precio + catalogo[j].precio === valor) {
                return [catalogo[i], catalogo[j]];
            }
        }
    }
    return null;
}

// Paso 3: Optimizada O(n) con Map de precios vistos (búsqueda del complemento)
function comboRegalo(catalogo, valor) {
    const preciosVistos = new Map();

    for (let i = 0; i < catalogo.length; i++) {
        const actual = catalogo[i];
        const complemento = valor - actual.precio;

        if (preciosVistos.has(complemento)) {
            return [preciosVistos.get(complemento), actual];
        }

        preciosVistos.set(actual.precio, actual);
    }

    return null;
}

// Paso 5: Producto estrella por ciudad (el que más veces aparece en sus ventas)
// Regla de desempate: conserva el primero que alcanzó la máxima frecuencia (orden cronológico de aparición).
function productoEstrellaPorCiudad(ventas) {
    if (ventas.length === 0) return {};

    // Map<ciudad, Map<producto, apariciones>>
    const frecuenciasPorCiudad = new Map();

    for (let i = 0; i < ventas.length; i++) {
        const ciudad = normalizarCiudad(ventas[i].ciudad);
        const prod = ventas[i].producto;

        if (!frecuenciasPorCiudad.has(ciudad)) {
            frecuenciasPorCiudad.set(ciudad, new Map());
        }

        const mapaProductos = frecuenciasPorCiudad.get(ciudad);
        mapaProductos.set(prod, (mapaProductos.get(prod) || 0) + 1);
    }

    const resultado = {};
    for (const [ciudad, mapaProductos] of frecuenciasPorCiudad.entries()) {
        let estrella = null;
        let maxApariciones = 0;

        for (const [prod, apariciones] of mapaProductos.entries()) {
            // Desempate estricto (>): mantiene el primero que alcanzó el máximo
            if (apariciones > maxApariciones) {
                maxApariciones = apariciones;
                estrella = prod;
            }
        }

        resultado[ciudad] = {
            producto: estrella,
            apariciones: maxApariciones
        };
    }

    return resultado;
}

// Paso 6: Primer cliente único en orden de aparición (dos recorridos + Map) -> O(n)
function primerClienteUnico(ventas) {
    if (ventas.length === 0) return null;

    // Primer recorrido: contar frecuencia de cada cliente en Map
    const conteo = new Map();
    for (let i = 0; i < ventas.length; i++) {
        const cliente = ventas[i].cliente;
        conteo.set(cliente, (conteo.get(cliente) || 0) + 1);
    }

    // Segundo recorrido: retornar el primer cliente con frecuencia === 1
    for (let i = 0; i < ventas.length; i++) {
        const cliente = ventas[i].cliente;
        if (conteo.get(cliente) === 1) {
            return cliente;
        }
    }

    return null;
}

// ==========================================
// VENTANA DESLIZANTE Y DOS PUNTEROS
// ==========================================

// Paso 1: Fuerza bruta O(n * k) para la mejor semana de k días consecutivos
function mejorSemanaBruta(dias, k) {
    if (!Array.isArray(dias) || k <= 0 || k > dias.length) {
        return null;
    }

    let maxTotal = -Infinity;
    let indiceInicio = 0;

    for (let i = 0; i <= dias.length - k; i++) {
        let sumaBloque = 0;
        for (let j = i; j < i + k; j++) {
            sumaBloque += dias[j];
        }

        if (sumaBloque > maxTotal) {
            maxTotal = sumaBloque;
            indiceInicio = i;
        }
    }

    return {
        indiceInicio: indiceInicio,
        diaInicio: indiceInicio + 1,
        total: maxTotal
    };
}

// Paso 2: Ventana deslizante O(n) de tamaño fijo k
function mejorSemana(dias, k) {
    if (!Array.isArray(dias) || k <= 0 || k > dias.length) {
        return null;
    }

    // 1. Calcular suma de la primera ventana [0 .. k-1]
    let sumaActual = 0;
    for (let i = 0; i < k; i++) {
        sumaActual += dias[i];
    }

    let maxTotal = sumaActual;
    let indiceInicio = 0;

    // 2. Deslizar la ventana: entra dias[i] y sale dias[i - k]
    for (let i = k; i < dias.length; i++) {
        sumaActual = sumaActual + dias[i] - dias[i - k];

        if (sumaActual > maxTotal) {
            maxTotal = sumaActual;
            indiceInicio = i - k + 1;
        }
    }

    return {
        indiceInicio: indiceInicio,
        diaInicio: indiceInicio + 1,
        total: maxTotal
    };
}

// Paso 5: Dos punteros sobre arreglo ordenado de menor a mayor -> O(n log n)
// Acepta tanto el catálogo de objetos [{ producto, precio }] como un arreglo numérico de precios
function parMasCercano(precios, presupuesto) {
    if (!Array.isArray(precios) || precios.length < 2) {
        return null;
    }

    // Normalizar a objetos { producto, precio } si se pasa un arreglo solo de números
    const items = precios.map((item, idx) =>
        typeof item === "number"
            ? { producto: `Producto #${idx + 1}`, precio: item }
            : { ...item }
    );

    // Ordenar copia de menor a mayor por precio: O(n log n)
    const ordenados = [...items].sort((a, b) => a.precio - b.precio);

    let izq = 0;
    let der = ordenados.length - 1;
    let mejorSuma = -Infinity;
    let mejorPar = null;

    while (izq < der) {
        const suma = ordenados[izq].precio + ordenados[der].precio;

        if (suma <= presupuesto) {
            if (suma > mejorSuma) {
                mejorSuma = suma;
                mejorPar = {
                    productos: [ordenados[izq], ordenados[der]],
                    suma: suma
                };
            }
            // Buscamos acercarnos aún más al presupuesto aumentando el precio menor
            izq++;
        } else {
            // La suma supera el presupuesto; reducimos el precio mayor
            der--;
        }
    }

    return mejorPar;
}

module.exports = {
    valorVenta,
    totalVentas,
    ventaMayor,
    unidadesVendidas,
    ticketPromedio,
    ventasCiudad,
    bubblesort,
    unidadesPorProducto,
    topProductosPorValor,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    normalizarCiudad,
    totalPorCiudad,
    ventasDelDia,
    primeraVentaContada,
    totalVendidoContado,
    ventaMayorContada,
    totalPorCiudadContado,
    clientesRecurrentes,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    clientesRecurrentesSet,
    comprasPorCliente,
    clientesRecurrentesMap,
    comboRegaloBruta,
    comboRegalo,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano
};