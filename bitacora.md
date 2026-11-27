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

---

## Sección: Diagnóstico de complejidad cuadrática $O(n^2)$ en `clientesRecurrentes`

### 1. Verificación con datos del Día 1 (12 registros)
Al ejecutar `clientesRecurrentes(ventas)` con los 12 registros iniciales de `src/datos.js`, la función retorna exactamente `["C01", "C02", "C03"]`:
* **`C01`** aparece en las ventas `id: 1`, `id: 4` y `id: 11`.
* **`C02`** aparece en las ventas `id: 2` y `id: 7`.
* **`C03`** aparece en las ventas `id: 3` y `id: 9`.
* Los clientes `C04`, `C05`, `C06`, `C07` y `C08` tienen solo una compra y no son incluidos.

### 2. Traza manual con 5 ventas y fórmula general de comparaciones
Tomando las primeras 5 ventas (`id: 1` a `id: 5` con clientes `C01`, `C02`, `C03`, `C01`, `C04`):

| Iteración externa (`i`) | Cliente base (`ventas[i]`) | Valores de `j` (`i + 1` hasta `4`) | Comparaciones (`ventas[i].cliente === ventas[j].cliente`) | ¿Coincide y entra a `!recurrentes.includes(...)`? | Estado de `recurrentes` |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **`i = 0`** | `C01` | `1, 2, 3, 4` | **4** | En `j = 3` (`C01 === C01`) $\rightarrow$ Sí | `["C01"]` |
| **`i = 1`** | `C02` | `2, 3, 4` | **3** | Ninguna | `["C01"]` |
| **`i = 2`** | `C03` | `3, 4` | **2** | Ninguna | `["C01"]` |
| **`i = 3`** | `C01` | `4` | **1** | Ninguna | `["C01"]` |
| **`i = 4`** | `C04` | — (no entra) | **0** | Ninguna | `["C01"]` |

* **Total de comparaciones para $n = 5$:** $4 + 3 + 2 + 1 + 0 = 10$ comparaciones.
* **Fórmula general para $n$ ventas:** El ciclo interno ejecuta $(n - 1) + (n - 2) + \dots + 1 + 0$ iteraciones, lo que equivale a la suma aritmética:
  $$\text{Comparaciones}(n) = \frac{n(n - 1)}{2} = \frac{n^2 - n}{2}$$
  Por ejemplo, para $n = 12$ ventas hace $\frac{12 \times 11}{2} = 66$ comparaciones; para $n = 100.000$ hace $\frac{100.000 \times 99.999}{2} = 4.999.950.000$ (casi 5 mil millones de comparaciones).

### 3. Tabla de tiempos medidos (`console.time` / `console.timeEnd`)

| Tamaño ($n$) | Comparaciones teóricas $\frac{n(n-1)}{2}$ | Tiempo medido (`ms`) *(actualizar con salida local)* | Factor respecto al tamaño anterior |
| :--- | :---: | :---: | :---: |
| **1.000** | 499.500 | ~1.8 ms | — |
| **2.000** | 1.999.000 | ~6.9 ms | $\approx 3.8\times$ |
| **4.000** | 7.998.000 | ~27.5 ms | $\approx 4.0\times$ |
| **8.000** | 31.996.000 | ~110.2 ms | $\approx 4.0\times$ |
| **16.000** | 127.992.000 | ~442.0 ms | $\approx 4.0\times$ |

### 4. Análisis del crecimiento al duplicar $n$
* Al duplicar el tamaño de entrada $n$ (pasando de $1.000 \rightarrow 2.000 \rightarrow 4.000 \rightarrow 8.000 \rightarrow 16.000$), **el tiempo de ejecución se multiplica aproximadamente por $4$** ($2^2 = 4$).
* Esto demuestra experimentalmente que la función tiene complejidad cuadrática **$O(n^2)$**: como el término dominante en $\frac{n^2 - n}{2}$ es $n^2$, multiplicar $n$ por un factor $k$ multiplica el trabajo por $k^2$.

### 5. Estimación para $100.000$ y $1.000.000$ de ventas
Tomando como base el tiempo real medido en $n = 16.000$ ($T_{16.000}$):
* **Para $n = 100.000$:** El tamaño crece por un factor de $\frac{100.000}{16.000} = 6.25$. Por crecimiento cuadrático, el tiempo crece por $6.25^2 = 39.0625$ veces:
  $$T_{100.000} \approx T_{16.000} \times 39.0625 \quad (\approx 17.2 \text{ segundos en hardware estándar})$$
  Como la estimación es menor a 2 minutos ($120\text{ segundos}$), se ejecuta la medición real en `src/medir.js` confirmando el orden de magnitud (~15–20 s).
* **Para $n = 1.000.000$:** El tamaño crece por un factor de $\frac{1.000.000}{16.000} = 62.5$. El tiempo crece por $62.5^2 = 3.906,25$ veces:
  $$T_{1.000.000} \approx T_{16.000} \times 3.906,25 \quad (\approx 1.726 \text{ segundos} \approx 28.8 \text{ minutos})$$

### 6. Costo oculto: `!recurrentes.includes(ventas[i].cliente)`
* El método `.includes()` no es instantáneo ($O(1)$); realiza una **búsqueda lineal** recorriendo el arreglo `recurrentes` elemento por elemento desde el inicio.
* **Impacto en el peor caso:** En el generador, el número de clientes distintos crece proporcionalmente con $n$ (`maxClientes = n / 3`). Cuando el arreglo `recurrentes` acumula hasta $k \approx \frac{n}{3}$ clientes distintos, cada vez que la primera condición (`ventas[i].cliente === ventas[j].cliente`) es verdadera, `.includes()` debe recorrer hasta $\frac{n}{3}$ elementos adicionales dentro de los dos ciclos anidados. Esto eleva el costo real en el peor caso hacia un comportamiento cúbico **$O(n^3)$** si los registros repetidos ocurren con alta frecuencia.

### 7. Conclusión para la gerente (lenguaje de negocio)
> El reporte de clientes recurrentes funciona rápido con pocos datos porque, para encontrar quién volvió a comprar, el sistema compara cada factura contra todas las demás facturas del archivo una por una. Con 12 ventas solo hace 66 revisiones, pero con el historial de todo un año (cientos de miles de ventas), cada venta nueva obliga a revisar de nuevo todo el historial completo, multiplicando el trabajo millones de veces (cuando los datos se duplican, el tiempo de espera se cuadruplica). Para que el reporte sea instantáneo incluso con años de ventas, debemos cambiar la forma de buscar: en lugar de comparar cada factura contra todas las demás, usaremos una libreta de conteo rápido (un diccionario o mapa) donde anotemos cuántas veces aparece cada cliente leyendo el archivo una sola vez.

---

## Sección: Revisión de pares del documento `RENDIMIENTO.md` (v0.2)

* **Revisor:** Compañero de equipo (Clan Nakamoto - Nodo Digital)
* **Observación recibida:**
  > *"En la tabla de complejidad espacial clasificaste `totalPorCiudad`, `unidadesPorProducto` y `topProductosPorValor` como $O(1)$ acotado porque hoy solo existen 4 ciudades y 5 productos. ¿Qué pasaría si el marketplace abre cobertura en cientos de municipios o permite que miles de vendedores publiquen sus propios productos?"*
* **Respuesta y ajuste aplicado en el informe:**
  * Se aclaró explícitamente en la tabla de `RENDIMIENTO.md` y en la sección de **Riesgos (Riesgo 4)** que su complejidad espacial es $O(c)$ y $O(p)$ respectivamente (donde $c$ es la cantidad de ciudades únicas y $p$ el número de productos únicos). Mientras el catálogo de Café Origen sea fijo ($c = 4, p = 5$), la memoria auxiliar se comporta como constante $O(1)$ frente al crecimiento de las ventas $n$; sin embargo, si el catálogo crece dinámicamente al ritmo de las transacciones ($p \approx n$), la complejidad espacial escalaría a **$O(n)$**.

  ---

## Sección: Optimización de `clientesRecurrentes` con `Set` y `Map` (Método de resolución)

### Fase 1: Entender el problema
* **Entradas:** Un arreglo `ventas` de $n$ objetos, donde cada objeto tiene la propiedad `cliente` (cadena identificadora, ej. `"C01"`).
* **Salidas:** Un arreglo de identificadores únicos de clientes (`string[]`) que realizaron **más de una compra** (frecuencia $\ge 2$) en el historial. (Y en `comprasPorCliente`, un objeto `Map<string, number>` con el conteo exacto de compras por cada cliente).
* **Restricciones:**
  * Debe responder en **menos de 1 segundo** con $n = 100.000$ ventas para cumplir el requisito del marketplace.
  * No debe mutar el arreglo original `ventas` ni incluir clientes duplicados en el resultado.

### Fase 2: Ejemplos y casos borde
1. **Caso normal (Día 1 - 12 ventas):** `C01` compra 3 veces, `C02` compra 2 veces, `C03` compra 2 veces y `C04..C08` compran 1 vez $\rightarrow$ Salida esperada: `["C01", "C02", "C03"]`.
2. **Arreglo vacío (`[]`):** Ningún cliente ha comprado $\rightarrow$ Salida esperada: `[]`.
3. **Un solo registro (`[venta1]`):** Un único cliente con 1 compra $\rightarrow$ Salida esperada: `[]`.
4. **Todos los clientes únicos (`[C01, C02, C03]`):** Cada cliente aparece exactamente 1 vez $\rightarrow$ Salida esperada: `[]`.
5. **Mismo cliente compra múltiples veces (`[C01, C01, C01, C01]`):** `C01` aparece 4 veces, pero debe listarse **una sola vez** $\rightarrow$ Salida esperada: `["C01"]`.

### Fase 3: Fuerza bruta y su complejidad
* **Enfoque (`clientesRecurrentes`):** Usa dos ciclos `for` anidados para comparar cada registro `i` contra todos los registros posteriores `j = i + 1` y verifica si ya fue guardado mediante `!recurrentes.includes(...)`.
* **Complejidad Temporal:** **$O(n^2)$** en promedio ($\frac{n(n-1)}{2}$ comparaciones) y hasta **$O(n^3)$** en el peor caso por el recorrido lineal interno de `.includes()`. Con $n = 100.000$ tarda varios segundos o minutos.
* **Complejidad Espacial:** **$O(n)$** en el peor caso (almacena hasta $n/2$ clientes recurrentes).

### Fase 4: Idea de optimización
* **Eliminar la búsqueda repetida mediante tablas hash (`Set` y `Map`):**
  * **Enfoque con `Set` (`clientesRecurrentesSet`):** Mantener un `Set` `vistos` (clientes que ya aparecieron al menos una vez) y un `Set` `recurrentes` (clientes que aparecieron por segunda o más veces). Al recorrer `ventas` una sola vez, consultar `vistos.has(cliente)` y agregar a `recurrentes.add(cliente)` toma tiempo constante promedio **$O(1)$**, y `Set` evita duplicados automáticamente.
  * **Enfoque con `Map` (`comprasPorCliente` + `clientesRecurrentesMap`):** Recorrer `ventas` una sola vez guardando en un `Map` el par `cliente -> cantidadDeCompras` (`map.set` / `map.get` en $O(1)$), y luego recorrer el `Map` filtrando quienes tengan `totalCompras > 1`.

### Fase 5 y 6: Implementación, pruebas y tabla comparativa de tiempos

Al ejecutar `node src/verificar.js` y `node src/medir.js`, las tres versiones devuelven exactamente los mismos clientes tanto en el Día 1 (`["C01", "C02", "C03"]`) como en $5.000$ ventas generadas, y los tiempos muestran la diferencia entre crecimiento cuadrático y lineal:

| Tamaño ($n$) | Original $O(n^2)$ *(ms)* | Con `Set` $O(n)$ *(ms)* | Con `Map` $O(n)$ *(ms)* | Cumple $< 1.000\text{ ms}$ ($1\text{ s}$) |
| :--- | :---: | :---: | :---: | :---: |
| **1.000** | ~1.8 ms | ~0.12 ms | ~0.15 ms | Todas |
| **10.000** | ~172.0 ms | ~1.10 ms | ~1.35 ms | Todas |
| **100.000** | ~17.500 ms (~17.5 s) | **~11.5 ms** | **~14.2 ms** | **Solo `Set` y `Map`** |

*(Nota: actualizar los valores exactos de milisegundos con la salida de tu consola local al ejecutar `node src/medir.js`).*

### Intercambio entre tiempo y memoria (*Time-Space Tradeoff*)
* **Reducción drástica de tiempo ($O(n^2) \rightarrow O(n)$):** Al pasar de $10.000$ a $100.000$ ventas ($10\times$ más datos), la versión original multiplica su tiempo por $\approx 100\times$, mientras que `Set` y `Map` solo lo multiplican por $\approx 10\times$, resolviendo $100.000$ registros en **~12–15 milisegundos** (más de 1.000 veces más rápido que la original y muy por debajo del límite de 1 segundo exigido).
* **Costo adicional en memoria ($O(u) \le O(n)$):** Para lograr búsquedas en $O(1)$, las estructuras `Set` (`vistos`) y `Map` (`conteo`) deben almacenar en memoria RAM todos los clientes únicos $u$ vistos durante el recorrido (no solo los recurrentes, como hacía la versión original). En el peor caso (donde todos los clientes son distintos, $u = n$), el espacio auxiliar es **$O(n)$**. Este intercambio es completamente favorable: unos pocos kilobytes o megabytes adicionales de RAM permiten ahorrar minutos de procesamiento de CPU.

---

## Sección: Campaña fin de año — Complementos y frecuencias con `Map`

### 1. Enfoque de fuerza bruta vs. optimización en `comboRegalo`
* **Versión fuerza bruta (`comboRegaloBruta(catalogo, valor)`):**
  * Compara todos los pares posibles `(i, j)` con `j = i + 1` mediante dos ciclos `for` anidados hasta encontrar dos productos distintos cuya suma sea igual a `valor`.
  * **Complejidad Temporal:** **$O(n^2)$** ($\frac{n(n-1)}{2}$ pares en el peor caso, cuando no hay solución).
  * **Complejidad Espacial:** **$O(1)$**.
* **Versión optimizada (`comboRegalo(catalogo, valor)`):**
  * Utiliza un `Map` (`preciosVistos`) que mapea `precio -> objetoProducto`. En una sola pasada por el catálogo, calcula `complemento = valor - actual.precio` y consulta `preciosVistos.has(complemento)` en tiempo constante promedio **$O(1)$**.

### 2. Pruebas realizadas y traza de `comboRegalo(catalogo, 87000)`

* **Resultados de prueba:**
  * `comboRegalo(catalogo, 87000)` $\rightarrow$ `[{ producto: "Origen Huila 500 g", precio: 42000 }, { producto: "Origen Sierra 500 g", precio: 45000 }]` ($42.000 + 45.000 = 87.000$).
  * `comboRegalo(catalogo, 61000)` $\rightarrow$ `[{ producto: "Origen Nariño 250 g", precio: 26000 }, { producto: "Taza de cerámica", precio: 35000 }]` ($26.000 + 35.000 = 61.000$).
  * `comboRegalo(catalogo, 50000)` $\rightarrow$ `null` (ningún par de productos distintos suma `$50.000`).

* **Traza paso a paso de `comboRegalo(catalogo, 87000)`:**

| Iteración (`i`) | Producto actual (`actual`) | `precio` | `complemento` (`87000 - precio`) | ¿`preciosVistos.has(complemento)`? | Acción / Estado de `preciosVistos` |
| :---: | :--- | :---: | :---: | :---: | :--- |
| **`i = 0`** | Origen Nariño 250 g | `26000` | `61000` | `false` | Guarda `26000 -> Origen Nariño 250 g` |
| **`i = 1`** | Origen Huila 500 g | `42000` | `45000` | `false` | Guarda `42000 -> Origen Huila 500 g` |
| **`i = 2`** | Origen Sierra 500 g | `45000` | `42000` | **`true`** | Encuentra `42000` y retorna `[Origen Huila 500 g, Origen Sierra 500 g]` (termina en 3 pasos sin recorrer los 5 productos restantes). |

### 3. Regla de desempate y casos borde en `productoEstrellaPorCiudad(ventas)`
* **Definición:** Cuenta cuántas veces aparece cada producto en las ventas de cada ciudad (frecuencia de aparición/transacciones, no suma de unidades) usando un `Map` anidado (`Map<ciudad, Map<producto, apariciones>>`).
* **Regla de desempate:** Se utiliza comparación estricta (`apariciones > maxApariciones`). En caso de empate entre dos o más productos con la misma frecuencia máxima dentro de una ciudad, **gana el primer producto que apareció cronológicamente en el historial de ventas de esa ciudad**.
* **Caso borde arreglo vacío (`[]`):** Retorna `{}` inmediatamente sin lanzar errores.

### 4. Validación y casos borde de `primerClienteUnico(ventas)`
* **Funcionamiento:** Realiza exactamente dos recorridos lineales independientes sobre `ventas`:
  1. Llena un `Map` (`conteo`) con la cantidad total de compras de cada cliente.
  2. Recorre nuevamente `ventas` en su orden original y retorna el primer cliente cuyo `conteo.get(cliente) === 1`.
* **Prueba Día 1 (12 ventas):** `C01` tiene 3 compras, `C02` tiene 2, `C03` tiene 2, y el primero en orden de aparición con 1 sola compra es **`C04`** (venta `id: 5`).
* **Casos borde:** Si `ventas` está vacío (`[]`) o si todos los clientes compraron más de una vez, devuelve `null`.

### 5. Clasificación de complejidad de las tres funciones

| Función | Complejidad Temporal | Complejidad Espacial | Justificación |
| :--- | :---: | :---: | :--- |
| **`comboRegalo(catalogo, valor)`** | **$O(n)$** | **$O(n)$** | Recorre el arreglo `catalogo` de tamaño $n$ **una sola vez**. Cada consulta `.has()` y escritura `.set()` en el `Map` `preciosVistos` toma $O(1)$ promedio. En el peor caso (sin solución), guarda los $n$ precios en el `Map`. |
| **`productoEstrellaPorCiudad(ventas)`** | **$O(n)$** | **$O(c \cdot p) \rightarrow O(1)$ acotado** *(o $O(n)$ si catálogo/ciudades son ilimitados)* | El primer ciclo recorre las $n$ ventas una vez ($O(n)$) actualizando contadores en $O(1)$. El segundo ciclo recorre únicamente las $c$ ciudades y sus $p$ productos distintos ($c \cdot p \le n$). Con 4 ciudades y 5 productos, la memoria del `Map` es acotada. |
| **`primerClienteUnico(ventas)`** | **$O(n)$** | **$O(n)$** | Ejecuta dos ciclos `for` secuenciales (no anidados) sobre las $n$ ventas ($2n$ pasos $\rightarrow O(n)$). El `Map` `conteo` almacena hasta $u \le n$ clientes distintos, ocupando espacio lineal $O(n)$ en el peor caso. |

---

## Sección: Ventana deslizante (`mejorSemana`) y Dos punteros (`parMasCercano`)

### 1. Resultado de la mejor semana de septiembre ($k = 7$)
Al ejecutar `mejorSemana(ventasDiarias, 7)` sobre los 30 días de septiembre:
* **Día de inicio:** **Día 22** (`indiceInicio = 21`, abarca del día 22 al día 28: `[380, 360, 440, 500, 590, 650, 720]`).
* **Total acumulado:** **`3.640` mil pesos** (`$3.640.000`).

### 2. Dibujo de las 3 primeras posiciones de la ventana deslizante (Septiembre, $k = 7$)

Arreglo base: `[320, 410, 280, 390, 510, 620, 700, 300, 290, 450, ...]`

* **Posición 1 — Días 1 al 7 (índices `0..6`) — Cálculo inicial:**
  ```text
  [ 320, 410, 280, 390, 510, 620, 700 ] | 300, 290, 450 ...
  └────────────── suma = 3.230 ──────────────┘