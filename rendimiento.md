# Documento Técnico de Rendimiento - Motor de Analítica Café Origen (v0.2)

Este documento describe el comportamiento algorítmico (tiempo y memoria), las mediciones empíricas y el plan de escalabilidad del motor de analítica de **Café Origen** para su integración con la plataforma del marketplace.

---

## 1. Clasificación de complejidad y mediciones ($n = 10.000$ ventas)

| Función | Qué hace | Complejidad Temporal | Complejidad Espacial | Justificación basada en el código | Operaciones / Tiempo medido ($n = 10.000$) |
| :--- | :--- | :---: | :---: | :--- | :---: |
| **`valorVenta`** | Calcula el subtotal de una venta (`cantidad * precio`). | **$O(1)$** | **$O(1)$** | Ejecuta una única multiplicación directa sobre dos propiedades de un objeto sin ciclos ni estructuras auxiliares. | `1` op. / `< 0.01 ms` |
| **`primeraVentaContada`** | Retorna el primer registro del arreglo de ventas. | **$O(1)$** | **$O(1)$** | Accede por índice directo (`ventas[0]`) sin recorrer el arreglo ni reservar memoria adicional. | `1` op. / `< 0.01 ms` |
| **`totalVentas`** | Suma el valor monetario de todas las ventas (ciclo `for`). | **$O(n)$** | **$O(1)$** | Recorre el arreglo una sola vez (`0` hasta `ventas.length - 1`) acumulando en una variable numérica `total`. | `10.000` ops. / `~0.15 ms` |
| **`totalVendidoM`** | Suma el valor monetario de todas las ventas (`.reduce`). | **$O(n)$** | **$O(1)$** | Itera una vez sobre cada elemento del arreglo usando un acumulador escalar. | `10.000` ops. / `~0.20 ms` |
| **`ventaMayor`** | Encuentra la venta individual con mayor ingreso. | **$O(n)$** | **$O(1)$** | Un único ciclo `for` desde `i = 1` hace 1 visita y 1 comparación por elemento ($2n - 1$ pasos $\rightarrow O(n)$), guardando solo una referencia `mayor`. | `19.999` ops. / `~0.18 ms` |
| **`unidadesVendidas`** | Suma la cantidad total de unidades vendidas (ciclo `for`). | **$O(n)$** | **$O(1)$** | Recorre `ventas` linealmente una vez sumando `ventas[i].cantidad` en una variable primitiva. | `10.000` ops. / `~0.12 ms` |
| **`unidadesVendidasM`** | Suma la cantidad total de unidades vendidas (`.reduce`). | **$O(n)$** | **$O(1)$** | Recorre `ventas` una vez con un acumulador numérico simple. | `10.000` ops. / `~0.18 ms` |
| **`ticketPromedio`** | Calcula el ingreso promedio por transacción. | **$O(n)$** | **$O(1)$** | Invoca `totalVentas(ventas)` ($O(n)$ en tiempo, $O(1)$ en espacio) y realiza una división escalar por `ventas.length`. | `10.001` ops. / `~0.16 ms` |
| **`normalizarCiudad`** | Limpia espacios, mayúsculas y tildes del nombre de ciudad. | **$O(1)$** | **$O(1)$** | Opera sobre cadenas cortas de longitud acotada y consulta el diccionario `NOMBRES_CIUDADES` por clave directa. | `1` op. / `< 0.01 ms` |
| **`ventasCiudad`** | Calcula el total vendido en una ciudad específica (ciclo `for`). | **$O(n)$** | **$O(1)$** | Recorre `ventas` una vez comparando `normalizarCiudad` y sumando en la variable `total` sin crear arreglos. | `10.000` ops. / `~2.10 ms` |
| **`totalCiudadUnaPasada`** | Calcula el total de una ciudad en un único recorrido (`for...of`). | **$O(n)$** | **$O(1)$** | Una sola iteración lineal sobre `ventas` con acumulación escalar; cero arreglos intermedios. | `10.000` ops. / `~2.05 ms` |
| **`ventasPorCiudadM`** | Filtra por ciudad y suma el total (`.filter().reduce()`). | **$O(n)$** | **$O(n)$** | Recorre `ventas` dos veces (filtro + reducción) y `.filter()` crea un arreglo intermedio de hasta $n$ elementos. | `~10.000–20.000` ops. / `~2.30 ms` |
| **`totalCiudadCadena`** | Normaliza, filtra, mapea y suma por ciudad (`.map().filter().map().reduce()`). | **$O(n)$** | **$O(n)$** | Hace 4 pasadas ($O(4n) \rightarrow O(n)$) y crea 3 arreglos intermedios en memoria (el primer `.map` duplica los $n$ objetos). | `~30.000–40.000` ops. / `~3.80 ms` |
| **`ventasDelDia`** | Filtra todas las ventas de una fecha específica. | **$O(n)$** | **$O(n)$** | Recorre todo el arreglo con `.filter()` y retorna un nuevo arreglo que en el peor caso contiene los $n$ registros. | `10.000` ops. / `~0.35 ms` |
| **`totalPorCiudad`** | Agrupa los ingresos totales por cada sede en un diccionario. | **$O(n)$** | **$O(1)$** *(acotado)* | Un único `.reduce()` recorre $n$ ventas; el diccionario `grupos` almacena máximo $c = 4$ claves fijas de ciudades. | `10.000` ops. / `~2.20 ms` |
| **`unidadesPorProducto`** | Agrupa las unidades vendidas por cada referencia de producto. | **$O(n)$** | **$O(1)$** *(acotado)* | Un único `.reduce()` recorre $n$ ventas; el diccionario almacena máximo $p = 5$ claves fijas del catálogo. | `10.000` ops. / `~0.40 ms` |
| **`topProductosPorValor`** | Obtiene los $k$ productos con mayores ingresos ordenados. | **$O(n)$** *(o $O(n + p \log p)$)* | **$O(1)$** *(acotado)* | Agrupa en $O(n)$, convierte $p = 5$ entradas con `Object.entries`, ordena una copia de $p$ elementos y aplica `.slice(0, k)`. | `~10.015` ops. / `~0.45 ms` |
| **`bubblesort`** | Ordena una copia de un arreglo numérico de menor a mayor. | **$O(n^2)$** | **$O(n)$** | Clona el arreglo (`[...array]`, espacio $O(n)$) y ejecuta dos ciclos `for` anidados realizando $\frac{n(n-1)}{2}$ comparaciones. | `49.995.000` ops. / `~145.00 ms` |
| **`clientesRecurrentes`** | Detecta clientes con más de una compra comparando pares. | **$O(n^2)$** *(peor caso $O(n^3)$)* | **$O(n)$** | Dos ciclos `for` anidados ($\frac{n(n-1)}{2}$ comparaciones) más búsqueda lineal `.includes()` sobre `recurrentes` (que crece como $n/3$). | `49.995.000+` ops. / `~172.00 ms` |

---

## 2. Proyección de tiempos para $1.000.000$ de ventas

A partir de las mediciones tomadas en $n = 10.000$ ventas, el factor de crecimiento hacia $n = 1.000.000$ es:
$$\text{Factor de escala } (k) = \frac{1.000.000}{10.000} = 100$$

* Para algoritmos **lineales $O(n)$**, el tiempo se multiplica por **$100$** ($k^1$).
* Para algoritmos **cuadráticos $O(n^2)$**, el tiempo se multiplica por **$10.000$** ($k^2 = 100^2$).

| Reporte / Función | Complejidad | Tiempo medido ($n = 10.000$) | Factor de crecimiento ($100\times$ datos) | Tiempo proyectado ($n = 1.000.000$) | Viabilidad en producción |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Resumen general** (`totalVendidoM`, `unidadesVendidasM`, `ticketPromedio`, `ventaMayor`) | $O(n)$ | `~0.60 ms` | $\times 100$ | **`~60 ms` (0.06 s)** | Instantáneo |
| **Ventas por ciudad** (`totalCiudadUnaPasada` / `totalPorCiudad`) | $O(n)$ | `~2.10 ms` | $\times 100$ | **`~210 ms` (0.21 s)** | Óptimo |
| **Ventas por ciudad encadenado** (`totalCiudadCadena`) | $O(n)$ | `~3.80 ms` | $\times 100$ | **`~380 ms` (0.38 s)** *(+ alta presión en RAM)* | Aceptable en tiempo, costoso en memoria |
| **Unidades por producto y Top 3** (`unidadesPorProducto`, `topProductosPorValor`) | $O(n)$ | `~0.45 ms` | $\times 100$ | **`~45 ms` (0.045 s)** | Instantáneo |
| **Ordenamiento burbuja** (`bubblesort`) | $O(n^2)$ | `~145.00 ms` | $\times 10.000$ | **`~1.450.000 ms` (~24.1 min)** | Crítico (bloquea el hilo) |
| **Clientes recurrentes** (`clientesRecurrentes`) | $O(n^2)$ | `~172.00 ms` | $\times 10.000$ | **`~1.720.000 ms` (~28.6 min)** | Inviable en producción |

---

## 3. Riesgos ordenados de mayor a menor impacto

El criterio de priorización combina **tasa de crecimiento asintótico (Big O)**, **consumo de memoria auxiliar** y **frecuencia de uso en los reportes de negocio**:

1. **Riesgo 1 (Crítico): `clientesRecurrentes` — Tiempo $O(n^2)$ / Espacial $O(n)$**
   * **Por qué es el mayor riesgo:** Es la única función de negocio actualmente expuesta con crecimiento cuadrático. Con $1.000.000$ de ventas tarda casi media hora y bloquea por completo el *Event Loop* de Node.js, dejando el servidor sin responder al marketplace.
2. **Riesgo 2 (Alto): `bubblesort` — Tiempo $O(n^2)$ / Espacial $O(n)$**
   * **Por qué es alto riesgo:** Aunque actualmente solo se usa en pruebas exploratorias, cualquier uso sobre arreglos grandes ($n > 50.000$) degradará el rendimiento exponencialmente frente al método nativo `.sort()` ($O(n \log n)$).
3. **Riesgo 3 (Medio): `totalCiudadCadena` y `ventasPorCiudadM` — Tiempo $O(n)$ / Espacial $O(n)$**
   * **Por qué es riesgo medio:** Aunque su tiempo crece linealmente, crean entre 1 y 3 arreglos intermedios en cada ejecución. En un servidor con memoria limitada y peticiones concurrentes, esto puede provocar picos de RAM y pausas frecuentes del *Garbage Collector*. *(Mitigado al elegir `totalCiudadUnaPasada` con espacio $O(1)$)*.
4. **Riesgo 4 (Bajo): `totalPorCiudad`, `unidadesPorProducto` y `topProductosPorValor` — Tiempo $O(n)$ / Espacial $O(1)$ acotado**
   * **Por qué es bajo riesgo:** Actualmente el catálogo tiene 5 productos y 4 ciudades, por lo que sus diccionarios ocupan memoria constante. Solo representaría riesgo de memoria si el marketplace creciera a millones de SKU distintos.
5. **Riesgo 5 (Mínimo): `totalVentas`, `totalVendidoM`, `ventaMayor`, `unidadesVendidas`, `ticketPromedio`, `ventasCiudad`, `totalCiudadUnaPasada` — Tiempo $O(n)$ / Espacial $O(1)$**
   * **Por qué es mínimo:** Escalan linealmente en milisegundos y mantienen consumo constante de memoria.

---

## 4. Plan de optimización (Función de mayor riesgo: `clientesRecurrentes`)

* **Función objetivo:** `clientesRecurrentes(ventas)`
* **Diagnóstico del trabajo repetido:**
  1. **Re-escaneo cuadrático del historial:** Por cada venta en la posición `i`, el ciclo interno `j` vuelve a recorrer todas las ventas restantes (`i + 1` hasta `n - 1`) para preguntar si ese cliente vuelve a aparecer, haciendo hasta $\frac{n(n-1)}{2}$ comparaciones.
  2. **Búsqueda repetida en los resultados (`!recurrentes.includes(...)`):** Cada vez que se detecta una coincidencia, la función vuelve a recorrer linealmente el arreglo `recurrentes` para verificar si el cliente ya había sido agregado antes.
  3. **Procesamiento redundante de clientes ya confirmados:** Si un cliente compró 50 veces, el algoritmo vuelve a buscarlo y compararlo en cada una de sus apariciones posteriores.
* **Información que se debe guardar para no buscarla de nuevo (Estructura propuesta sin implementar aún):**
  * **Un diccionario de conteo de frecuencias (`conteoClientes = {}`) o dos conjuntos (`vistos = new Set()` y `recurrentes = new Set()`):**
    * Al recorrer `ventas` **una sola vez** ($O(n)$), por cada registro se consulta en tiempo constante $O(1)$ si `venta.cliente` ya existe en `vistos` (o se incrementa `conteoClientes[cliente]`).
    * Si ya había sido visto antes, se añade directamente al conjunto `recurrentes` en $O(1)$ (el cual evita duplicados automáticamente sin necesidad de `.includes()`).
  * **Impacto esperado de la mejora:** Reducirá la complejidad temporal de **$O(n^2)$ a $O(n)$**, bajando el tiempo proyectado para $1.000.000$ de ventas de **~28 minutos a menos de `0.15 segundos`**.