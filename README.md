# Café Origen - Motor de Analítica (v0.1)

Motor de análisis de ventas desarrollado en Node.js para **Café Origen**. Permite procesar registros comerciales, validar la consistencia entre algoritmos iterativos y métodos funcionales de arreglos, y generar un informe ejecutivo directamente en la consola sin necesidad de modificar el código fuente.

## Estructura del proyecto

```text
cafe-origen-analitica/
├── src/
│   ├── datos.js       # Dataset de ventas de Café Origen
│   ├── analitica.js   # Funciones puras de cálculo, agrupación, ranking y filtrado
│   ├── explorar.js    # Exploración inicial y detección de casos borde
│   ├── verificar.js   # Script de pruebas automatizadas (ciclos vs. métodos)
│   └── reporte.js     # Informe ejecutivo formateado para consola (v0.1)
├── bitacora.md        # Diccionario de datos, casos borde, trazas y depuración
└── README.md          # Documentación de uso y alcance del proyecto