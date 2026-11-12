# Misión Lucentum

Juego para aprender a programar en **TypeScript** controlando un rover en Marte. Material de mi Trabajo Fin de Máster (Máster de Profesorado de Secundaria, especialidad de Informática, Universidad de Alicante).

El alumnado escribe código y ve al momento qué hace el rover: si llega a la base, si choca con una roca o si cae en un cráter. Los errores (de sintaxis, de tipos y de ejecución) aparecen en español y señalan la línea.

**Destinatarios:** módulo de Programación (0485), 1.º de DAW, primer trimestre.

## Cómo se usa

Descarga `index.html` y ábrelo en el navegador. No necesita instalación ni conexión a internet: el compilador de TypeScript y las fuentes van dentro del archivo.

## Contenido didáctico

27 misiones, organizadas en parejas: una **con huecos** (`___`) que guía al alumno y otra **de refuerzo** en la que escribe todo el código. La última combina todo lo anterior.

| Misiones | Concepto |
|---|---|
| 1–2 | Secuencia de instrucciones |
| 3–4 | Constantes |
| 5–6 | Operadores aritméticos |
| 7–8 | Variables (`let`) |
| 9–10 | Valores de retorno |
| 11–12 | Tipos de datos |
| 13–14 | Condicionales |
| 15–16 | Operadores lógicos y `else if` |
| 17–18 | Bucle `for` |
| 19–20 | Bucle `while` |
| 21–22 | Bucles anidados |
| 23–24 | Funciones |
| 25–26 | Arrays |
| 27 | Misión final |

Muchas misiones se comprueban en varios mapas a la vez, para que el programa tenga que ser general y no valga escribir los números a mano.

## Estructura del repositorio

| Ruta | Qué es |
|---|---|
| `index.html` | El juego completo, en un solo archivo |
| `docs/indice-misiones.md` | Las 27 misiones, el orden y por qué |
| `docs/principios-pedagogicos.md` | Principios en los que se apoya el diseño |
| `docs/examenes.md` | Diseño de la evaluación: exámenes por bloque y preguntas orales |
| `docs/soluciones.md` | Una solución de referencia por misión |
| `tests/test-misiones.js` | Pruebas automáticas de las 27 misiones |

## Pruebas

```
npm install
npm test
```

Para cada misión ejecuta la solución de referencia, el código inicial con los huecos bien rellenados y un intento incorrecto, en todos sus mapas.

## Cómo se ha hecho

El diseño didáctico (secuencia de contenidos, misiones, decisiones de interfaz y evaluación) es mío. La programación del juego se ha hecho con **Claude** (Anthropic), un asistente de IA, siguiendo esas decisiones; yo he dirigido, probado y validado cada cambio.

## Estado

Prototipo terminado, pendiente de probar con alumnado en las prácticas del máster.

## Créditos de terceros

El archivo `index.html` incluye:

- [TypeScript](https://github.com/microsoft/TypeScript) 5.4.5, de Microsoft, bajo licencia Apache 2.0.
- Las fuentes [VT323](https://fonts.google.com/specimen/VT323), [IBM Plex Sans](https://github.com/IBM/plex) e [IBM Plex Mono](https://github.com/IBM/plex), bajo licencia SIL Open Font License 1.1.
