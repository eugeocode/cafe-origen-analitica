const CATALOGO_PRODUCTOS = [
    { producto: "Origen Huila 500 g", precio: 42000 },
    { producto: "Origen Nariño 250 g", precio: 26000 },
    { producto: "Origen Sierra 500 g", precio: 45000 },
    { producto: "Prensa francesa", precio: 95000 },
    { producto: "Molino manual", precio: 120000 }
];

const CIUDADES = ["Medellín", "Bogotá", "Cali", "Pereira"];

function generarVentas(n) {
    const ventasGeneradas = [];
    const maxClientes = Math.max(1, Math.floor(n / 3));

    for (let i = 0; i < n; i++) {
        const indiceProd = Math.floor(Math.random() * CATALOGO_PRODUCTOS.length);
        const itemCatalogo = CATALOGO_PRODUCTOS[indiceProd];

        const indiceCiudad = Math.floor(Math.random() * CIUDADES.length);
        const ciudadElegida = CIUDADES[indiceCiudad];

        const numCliente = Math.floor(Math.random() * maxClientes) + 1;
        const clienteFormateado = "C" + String(numCliente).padStart(2, "0");

        const cantidad = Math.floor(Math.random() * 5) + 1;

        const dia = (i % 30) + 1;
        const fecha = `2026-09-${String(dia).padStart(2, "0")}`;

        ventasGeneradas.push({
            id: i + 1,
            fecha: fecha,
            cliente: clienteFormateado,
            producto: itemCatalogo.producto,
            ciudad: ciudadElegida,
            cantidad: cantidad,
            precio: itemCatalogo.precio
        });
    }

    return ventasGeneradas;
}

module.exports = { generarVentas };