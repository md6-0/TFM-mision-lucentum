# Misión Lucentum — índice de contenidos y orden

Juego para enseñar programación básica (TypeScript) con corrección inmediata. 27 misiones en parejas: una de **huecos** (scaffolding) y otra de **refuerzo** (escribir el código entero), más una misión final.

Alcance: solo lo básico. Fuera: POO, plantillas de texto, tipos propios, excepciones, entrada/salida, ficheros, recursión.

| # | Misión | Concepto | Tipo |
|---|---|---|---|
| 1 | Primer contacto | Secuencia de instrucciones | huecos |
| 2 | Ruta de muestras | Secuencia de instrucciones | refuerzo |
| 3 | Primera constante | Constantes | huecos |
| 4 | La escalera | Constantes | refuerzo |
| 5 | Una casilla antes | Operadores aritméticos | huecos |
| 6 | Cálculo de ruta | Operadores aritméticos | refuerzo |
| 7 | La escalera que crece | Variables (`let`) | huecos |
| 8 | Bajada al cráter | Variables (`let`, restando) | refuerzo |
| 9 | Hasta la roca | Valores de retorno | huecos |
| 10 | Medir antes de avanzar | Valores de retorno | refuerzo |
| 11 | Informe a la Tierra | Tipos de datos | huecos |
| 12 | Informe de ruta | Tipos de datos | refuerzo |
| 13 | Primera decisión | Condicionales | huecos |
| 14 | Esquivar el cráter | Condicionales con bloques | refuerzo |
| 15 | Obstáculo en el camino | Operadores lógicos y `else if` | huecos |
| 16 | Cruce de caminos | Operadores lógicos y `else if` | refuerzo |
| 17 | Avance en bucle | Bucle `for` | huecos |
| 18 | Franja de muestras | Bucle `for` | refuerzo |
| 19 | Hasta el muro | Bucle `while` | huecos |
| 20 | En busca del hielo | Bucle `while` | refuerzo |
| 21 | Barrido de zona | Bucles anidados | huecos |
| 22 | Zonas de distinto tamaño | Bucles anidados | refuerzo |
| 23 | Rutinas | Funciones (parámetros) | huecos |
| 24 | Rutinas con respuesta | Funciones (`return`, ámbito) | refuerzo |
| 25 | Ruta como dato | Arrays | huecos |
| 26 | Galería en zigzag | Arrays (`push`, acumulador) | refuerzo |
| 27 | Regreso a Lucentum | Todo junto | final |

## Por qué este orden
- Operadores aritméticos antes de variables: cambiar un valor (`escalon = escalon + 1`) necesita operadores.
- Tipos tras los valores de retorno: ya han usado números y textos durante ocho misiones, solo se les da nombre.
- Lógicos justo tras los `if`: son una ampliación de las condiciones.
- Anidados tras `for` y `while`: necesitan ambos.
- Funciones antes de arrays: se pueden escribir funciones que reciben o devuelven arrays.

## Decisiones tomadas
- Constantes y variables se mantienen separadas (no se fusionan).
- Todas las misiones están desbloqueadas desde el inicio, para poder empezar por cualquier tramo en las prácticas.
- El juego comprueba los tipos de TypeScript antes de ejecutar, con mensajes en español.
- Pendiente de decidir: `break` no está en ninguna misión.

## Observaciones de pruebas informales
- Prueba con dos personas sin conocimientos de programación (20/10/2026): les gustó. Pidieron cambiar de misión desde los puntos de progreso (hecho). La misión 8 original (una espiral) no se entendía porque no se veía para qué servía la espiral; se sustituyó por una escalera que baja con escalones decrecientes (3, 2, 1).

## Tramos para el piloto en prácticas (6–10 misiones)
- Curso que parte de cero: 3–12 (constantes a tipos).
- Curso con nociones previas: 11–18 (tipos, condicionales, lógicos y `for`).
