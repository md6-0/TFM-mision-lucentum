# Misión Lucentum — base para los exámenes y la evaluación oral

Diseño acordado el 21/10/2026. Base de trabajo para los cuatro exámenes del juego y para la evaluación oral en las clases normales; cada examen concreto se diseña aparte.

## Decisiones

| | Decisión |
|---|---|
| **Cuándo** | Al final de cada bloque de conceptos |
| **Bloques** | 1: misiones 1–8 (secuencia, constantes, operadores, variables) · 2: 9–16 (valores de retorno, tipos, condicionales, lógicos) · 3: 17–22 (`for`, `while`, anidados) · 4: 23–27 (funciones, arrays, misión final) |
| **Formato** | Un archivo de examen independiente por bloque, subido a Moodle con restricción de acceso; se desbloquea al empezar la clase |
| **Duración** | Toda la sesión: unos 40 minutos de trabajo |
| **Ejercicios** | 4 ejercicios, unos 10 minutos cada uno |
| **Ayudas** | Se mantienen el enunciado y la documentación. Sin pista ni solución de referencia |
| **Resultado** | El alumno ve si el programa funciona (corrección inmediata). Se evalúa si es capaz de resolver un problema nuevo con sus conocimientos y la documentación |
| **Huecos / desde cero** | Combinación de ambos; los ejercicios desde cero valen más |
| **Entrega** | Descargan el archivo de progreso (JSON) y lo suben a una Tarea de Moodle que se cierra al final de la clase |
| **Corrección** | En casa. Cada examen se genera junto con un corrector para el profesor, que vuelve a ejecutar el código de cada alumno (no se fía del JSON, que es editable) |
| **Internet** | Se quita en el aula si es posible; si no, vigilancia |
| **Evaluación oral** | No forma parte del examen; se hace en las clases normales (ver más abajo) |

## Estructura de cada examen (orientativa)

Ejercicios ordenados de menos a más difícil, para que quien se bloquee en el primero no pierda todo el examen.

| Ej. | Tipo | Qué evalúa | Peso orientativo |
|---|---|---|---|
| 1 | Huecos | Un concepto del bloque | 2 |
| 2 | Huecos | Dos conceptos combinados | 2 |
| 3 | Desde cero | Uno o dos conceptos | 3 |
| 4 | Desde cero | Combinación del bloque | 3 |

Los pesos están por decidir.

## Logística
- Con sesiones de 50–55 minutos quedan 10–15 para arrancar, desbloquear el archivo y entregar.
- Avisar 5 minutos antes del final para descargar el JSON y subirlo con calma.
- Si hay varios grupos en días distintos, preparar variantes por grupo (mismo problema, otro mapa u otros números) para que el enunciado no pase de un grupo a otro.

## Bloque 1 — propuesta inicial (pendiente de ajustar)
1. **Huecos:** una ruta con una constante ya declarada en la que falta usarla en los `move()`.
2. **Huecos:** calcular pasos a partir de un dato con un operador (la mitad de un ancho, una casilla menos…).
3. **Desde cero:** declarar una constante con un dato del enunciado y llegar a la base calculando con ella.
4. **Desde cero:** un recorrido en el que un valor cambia por el camino y obliga a usar `let`, con una forma distinta a las de las misiones 7 y 8.

## Evaluación oral en las clases normales

Técnica elegida: **preguntar en su sitio mientras se pasea por el aula**, sin parar la clase. 30–60 segundos por alumno delante de su pantalla.

- **Recorrido planificado:** llevar la cuenta de a quién se ha preguntado y empezar cada sesión por los que faltan, para no preguntar siempre a los que llaman o a los que están más cerca.
- **Banco de preguntas por bloque:** 5–6 preguntas tipo por concepto («¿qué hace esta línea?», «¿qué pasa si cambio X?», «¿por qué `let` aquí?»). Evita improvisar y hace que todos reciban preguntas equivalentes.
- **Sobre su propio código, no sobre teoría:** que señalen una línea suya y la expliquen. Si el código no es suyo, se nota enseguida.
- **Anotar en el momento:** lista de clase en papel o en el móvil, con 0 (no lo sabe), 1 (a medias) o 2 (lo domina), y alguna palabra si hace falta.
- **Tope de un minuto por alumno:** si alguien necesita más explicación, eso ya es ayudar y no evaluar; se anota y se vuelve después.
- **Que no parezca un interrogatorio:** mezclar las visitas para ayudar y para preguntar, para que sigan llamando cuando tengan dudas.
- **Peso en la nota por decidir:** si es sobre todo formativa (feedback y detección temprana) puede pesar poco con este registro ligero; si va a pesar mucho, hay que vincularla a criterios de evaluación concretos y registrar más.
