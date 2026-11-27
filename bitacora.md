Seccion diccionario de datos

los datos de index pertenecen al numero perteneciente de cada objeto dentro del arreglo

los atributos id, fecha, cliente, producto, ciudad, cantidad y precio son caracteristicas de cada objeto ventas 

Seccion casos borde detectados 

el primer caso seria que dentro de ciudades, hay un medellin escrito con m minuscula, lo que hare sera ponerlo en mayuscula asi como el resto de los datos

el segundo caso seria que dentro de cantidades, hay un 0, lo cual no indica mucho si es un error o simplemente algo en el historial, a lo tanto yo no tocare ese dato y simplemente le dejare alli

la prueba de las funciones con el arreglo vacio me dieron los siguientes resultados: 

Total de ventas: 0
Venta mayor: undefined
Unidades vendidas: 0
Ticket promedio: 0
Ventas en Medellín: 0
Total ventas en Cali: 0
Total ventas en Bogotá: 0
Array organizado: [
   0,  1,   2,    2,  3,
   5,  6,   8,   12, 32,
  34, 34, 565, 2354
]

Prueba a mano
Iteración (i)	Registro (id)	Operación (cantidad * precio)	valorVenta(ventas[i])	total acumulado
Inicio	—	—	—	0
i = 0	1	2 * 42000	84000	84000
i = 1	2	1 * 26000	26000	110000
i = 2	3	1 * 95000	95000	205000
i = 3	4	1 * 42000	42000	247000
i = 4	5	3 * 45000	135000	382000
i = 5	6	2 * 26000	52000	434000
i = 6	7	1 * 120000	120000	554000
i = 7	8	0 * 42000	0	554000
i = 8	9	2 * 45000	90000	644000
i = 9	10	4 * 42000	168000	812000
i = 10	11	1 * 95000	95000	907000
i = 11	12	3 * 26000	78000	985000

Iteración (i)	Registro (id)	valorVenta(ventas[i])	valorVenta(mayor) actual	¿ventas[i] > mayor?	Nuevo mayor (id)
Inicio	1	—	84000	—	1
i = 1	2	26000	84000	FALSE	1
i = 2	3	95000	84000	TRUE	3
i = 3	4	42000	95000	FALSE	3
i = 4	5	135000	95000	TRUE	5
i = 5	6	52000	135000	FALSE	5
i = 6	7	120000	135000	FALSE	5
i = 7	8	0	135000	FALSE	5
i = 8	9	90000	135000	FALSE	5
i = 9	10	168000	135000	TRUE	10
i = 10	11	95000	168000	FALSE	10
i = 11	12	78000	168000	FALSE	10

---

## Sección: Del ciclo al método (rankings y agrupaciones)

### Ajustes y casos borde resueltos
* **Normalización de ciudades (`normalizarCiudad`)**: En `datos.js` las ciudades aparecen sin tilde (`"Medellin"`, `"Bogota"`) y en las pruebas o entradas pueden llegar con espacios extra (`"Bogotá "`, `"  medellín  "`) o distintas mayúsculas. Se implementó `limpiarTextoClave` usando `.trim()`, `.toLowerCase()` y `.normalize("NFD")` junto con el diccionario `NOMBRES_CIUDADES` para garantizar que `totalPorCiudad` devuelva exactamente las cuatro ciudades (`Medellín`, `Bogotá`, `Cali` y `Pereira`) sin grupos duplicados.
* **Inmutabilidad del arreglo `ventas`**: En `topProductosPorValor(ventas, k)` se utilizó el operador de propagación (`[...Object.entries(...)]` y `[...listaProductos]`) antes de aplicar `.sort()` para evitar que el ordenamiento altere los datos originales.

### Relación de cada función con las cinco preguntas sobre colecciones

1. **`totalVendidoM(ventas)`**
   * **¿Qué recorro?** El arreglo `ventas`.
   * **¿Qué filtro?** No se filtra ningún elemento (se procesan todos los registros; los que tienen `cantidad: 0` aportan `0` al total).
   * **¿Qué transformo?** Cada objeto `venta` se transforma en su valor monetario mediante `valorVenta(venta)`.
   * **¿Qué acumulo?** La suma total en pesos dentro del acumulador `total` iniciado en `0`.
   * **¿Cómo agrupo?** No agrupa; reduce toda la colección a un único valor numérico.

2. **`unidadesVendidasM(ventas)`**
   * **¿Qué recorro?** El arreglo `ventas`.
   * **¿Qué filtro?** Ninguno; se incluyen todas las ventas del arreglo.
   * **¿Qué transformo?** De cada venta se extrae el valor numérico `venta.cantidad`.
   * **¿Qué acumulo?** El total de unidades vendidas en el acumulador `totalUnidades` iniciado en `0`.
   * **¿Cómo agrupo?** No agrupa; consolida toda la colección en un solo número.

3. **`ventasPorCiudadM(ventas, ciudad)`**
   * **¿Qué recorro?** El arreglo `ventas`.
   * **¿Qué filtro?** Con `.filter()`, únicamente las ventas cuya ciudad normalizada (`normalizarCiudad(venta.ciudad)`) coincide con la ciudad buscada normalizada.
   * **¿Qué transformo?** Cada venta filtrada en su valor monetario con `valorVenta(venta)`.
   * **¿Qué acumulo?** La suma en pesos correspondiente a esa ciudad, iniciando en `0`.
   * **¿Cómo agrupo?** No genera múltiples grupos; filtra previamente para acumular una sola ciudad.

4. **`totalPorCiudad(ventas)`**
   * **¿Qué recorro?** El arreglo `ventas`.
   * **¿Qué filtro?** Ninguno; se contabilizan todas las ventas.
   * **¿Qué transformo?** El nombre `venta.ciudad` a través de `normalizarCiudad()` para unificar tildes, mayúsculas y espacios.
   * **¿Qué acumulo?** Un diccionario (`grupos = {}`) donde cada clave es la ciudad normalizada y su valor es la suma de `valorVenta(venta)`.
   * **¿Cómo agrupo?** Usando el nombre normalizado de la ciudad como llave dinámica dentro del objeto acumulador del `reduce`.

5. **`unidadesPorProducto(ventas)`**
   * **¿Qué recorro?** El arreglo `ventas`.
   * **¿Qué filtro?** Ninguno; se suman todas las cantidades registradas.
   * **¿Qué transformo?** Se extraen `venta.producto` y `venta.cantidad` de cada registro.
   * **¿Qué acumulo?** Un diccionario (`grupos = {}`) que acumula el total de unidades por producto.
   * **¿Cómo agrupo?** Usando `venta.producto` como llave dinámica del objeto acumulador.

6. **`topProductosPorValor(ventas, k)`**
   * **¿Qué recorro?** Primero `ventas` para sumar ingresos por producto, y luego el arreglo de pares `[producto, ingresos]` obtenido con `Object.entries()`.
   * **¿Qué filtro?** Al final, mediante `.slice(0, k)`, se seleccionan únicamente los `k` primeros productos del ranking.
   * **¿Qué transformo?** Cada par `[producto, ingresos]` en un objeto `{ producto, ingresos }`, seguido de un ordenamiento descendente con `.sort((a, b) => b.ingresos - a.ingresos)`.
   * **¿Qué acumulo?** Un diccionario temporal `ingresosPorProducto` con el dinero total generado por cada producto.
   * **¿Cómo agrupo?** Agrupa por `venta.producto` en el diccionario inicial antes de convertir a arreglo y ordenar una copia.

   ---

## Sección: Registro de depuración (v0.1)

### Error 1: Ciudades duplicadas en la agrupación ("Bogotá" aparecía dos veces)
* **Síntoma:** Al agrupar el total vendido por ciudad, una misma ciudad aparecía dividida en múltiples filas o claves distintas dentro del reporte (por ejemplo, `"Bogota"`, `"Bogotá"` o `"Bogotá "`).
* **Entrada que lo produce:** Registros en `datos.js` o consultas donde el campo `ciudad` contiene variaciones de tildes, mayúsculas/minúsculas o espacios al inicio/final (ej. `"Bogota"` vs `"Bogotá "`, o `"medellin"` vs `"Medellín"`).
* **Hipótesis:** La función de agrupación estaba usando `venta.ciudad` directamente como clave del objeto diccionario sin limpiar espacios ni estandarizar acentos y capitalización.
* **Prueba realizada:** Se ejecutó `totalPorCiudad(ventas)` pasando entradas con distintas variaciones (`"Bogota"`, `"Bogotá "`, `"  medellín  "`) y se verificó el número de llaves resultantes con `Object.keys(totalPorCiudad(ventas))` en `src/verificar.js`.
* **Causa:** En JavaScript, las claves de los objetos son sensibles a mayúsculas, tildes y espacios (`"Bogota" !== "Bogotá"`), por lo que cada variante generaba una entrada independiente en el diccionario.
* **Corrección:** Se implementó `limpiarTextoClave()` (`.trim()`, `.toLowerCase()`, `.normalize("NFD")`) junto con el mapa `NOMBRES_CIUDADES` dentro de `normalizarCiudad()`. De este modo, cualquier variante se convierte a una única clave estándar (`"Medellín"`, `"Bogotá"`, `"Cali"`, `"Pereira"`), demostrando en `verificar.js` que se obtienen exactamente 4 grupos sin duplicados.

### Error 2: Ticket promedio devolvía `NaN` al filtrar un día sin ventas
* **Síntoma:** Al consultar el resumen de una fecha sin registros de venta (como `"2026-09-10"`), el indicador `ticketPromedio` mostraba `NaN` (o `$ NaN` al formatear) y `ventaMayor` devolvía `undefined`.
* **Entrada que lo produce:** Un arreglo vacío `[]` devuelto por `ventasDelDia(ventas, "2026-09-10")`.
* **Hipótesis:** La fórmula del promedio dividía el total vendido (`0`) entre la cantidad de registros (`ventas.length`, que también es `0`), produciendo `0 / 0 = NaN` en JavaScript.
* **Prueba realizada:** Se invocó `ventasDelDia(ventas, "2026-09-10")` (que retorna `[]`) y se pasó el resultado a `ticketPromedio([])`, `ventaMayor([])` y `mostrarResumen()` en `src/reporte.js`.
* **Causa:** Ausencia de una cláusula de guarda para colecciones vacías antes de ejecutar la división (`total / 0` en JavaScript evalúa a `NaN`) y falta de validación inicial en `mostrarResumen`.
* **Corrección:** En `ticketPromedio(ventas)` se mantuvo la guarda explícita `if (ventas.length === 0) return 0;`, en `ventaMayor(ventas)` se agregó `if (ventas.length === 0) return null;`, y en `mostrarResumen()` de `src/reporte.js` se validó `listaVentas.length === 0` para imprimir un mensaje claro y valores en `$ 0` sin `NaN` ni `undefined`.
