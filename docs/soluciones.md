# Misión Lucentum — soluciones de referencia

Una solución posible por misión, no la única. En las misiones con huecos (las impares de la 1 a la 25) el código es la versión completa, no solo los huecos.

## Misión 1 — Primer contacto (Secuencia de instrucciones)

```ts
move("east");
move("east");
collect();
move("east");
move("north");
```

## Misión 2 — Ruta de muestras (Secuencia de instrucciones)

```ts
move("south");
move("east");
move("east");
move("east");
collect();
move("north");
move("north");
move("north");
move("east");
move("east");
collect();
move("east");
move("south");
move("south");
```

## Misión 3 — Primera constante (Constantes)

```ts
const pasos: number = 3;

move("east", pasos);
move("north", pasos);
```

## Misión 4 — La escalera (Constantes)

```ts
const escalon: number = 2;

move("east", escalon);
move("north", escalon);
move("east", escalon);
move("north", escalon);
```

## Misión 5 — Una casilla antes (Operadores aritméticos)

```ts
const distancia: number = 5;

move("east", distancia - 1);
collect();
move("east", 1);
```

## Misión 6 — Cálculo de ruta (Operadores aritméticos)

```ts
const ancho: number = 8;
const ultima: number = ancho - 1;   // 7
const mitad: number = ancho / 2;    // 4

move("east", ultima);
collect();
move("west", ultima - mitad);
```

## Misión 7 — La escalera que crece (Variables)

```ts
let escalon: number = 1;

move("east", escalon);
move("north", escalon);
escalon = escalon + 1;

move("east", escalon);
move("north", escalon);
escalon = escalon + 1;

move("east", escalon);
move("north", escalon);
```

## Misión 8 — Bajada al cráter (Variables)

```ts
let escalon: number = 3;

move("east", escalon);
move("south", escalon);
escalon = escalon - 1;

move("east", escalon);
move("south", escalon);
escalon = escalon - 1;

move("east", escalon);
move("south", escalon);
```

## Misión 9 — Hasta la roca (Valores de retorno)

```ts
const libres: number = distance("east");

move("east", libres);
```

## Misión 10 — Medir antes de avanzar (Constantes y valores de retorno)

```ts
const libres: number = distance("east");

move("east", libres - 1);
move("north", 2);
```

## Misión 11 — Informe a la Tierra (Tipos de datos)

```ts
const nombre: string = "Rover";
const libres: number = distance("east");
const delante: string = scan("east");
const hayMuestra: boolean = delante === "sample";

console.log("Aquí", nombre, "informando.");
console.log("Casillas libres al este:", libres);
console.log("Delante hay:", delante);
console.log("¿Muestra delante?", hayMuestra);

move("east", libres);
```

## Misión 12 — Informe de ruta (Tipos de datos)

```ts
const nombre: string = "Rover";
const recorrido: number = distance("east");

move("east", recorrido);

const rutaLarga: boolean = recorrido > 5;
console.log("Nombre:", nombre);
console.log("Casillas recorridas:", recorrido);
console.log("¿Ruta larga?", rutaLarga);
```

## Misión 13 — Primera decisión (Condicionales)

```ts
if (scan("north") === "base") {
  move("north");
} else {
  move("south");
}
```

## Misión 14 — Esquivar el cráter (Condicionales con bloques)

```ts
if (scan("east") === "crater") {
  move("north");
  move("east", 2);
  move("south");
} else {
  move("east", 2);
}
```

## Misión 15 — Obstáculo en el camino (Operadores lógicos y else if)

```ts
const delante: string = scan("east");

if (delante === "rock" || delante === "crater") {
  move("north");
  move("east", 2);
  move("south");
} else if (delante === "sample") {
  move("east");
  collect();
  move("east");
} else {
  move("east", 2);
}
```

## Misión 16 — Cruce de caminos (Operadores lógicos y else if)

```ts
const norte: string = scan("north");
const sur: string = scan("south");

if (norte !== "rock" && norte !== "crater") {
  move("north", 2);
} else if (sur !== "rock" && sur !== "crater") {
  move("south", 2);
} else {
  move("east", 2);
}
```

## Misión 17 — Avance en bucle (Bucle for)

```ts
for (let i: number = 0; i < 6; i++) {
  move("east");
}
```

## Misión 18 — Franja de muestras (Bucle for)

```ts
for (let i: number = 0; i < 10; i++) {
  move("east");
  collect();
}
move("east");
```

## Misión 19 — Hasta el muro (Bucle while)

```ts
while (scan("east") !== "rock") {
  move("east");
}
```

## Misión 20 — En busca del hielo (Bucle while)

```ts
while (scan("east") !== "sample") {
  move("east");
}
move("east");
collect();
move("east", distance("east"));
```

## Misión 21 — Barrido de zona (Bucles anidados)

```ts
for (let fila: number = 0; fila < 3; fila++) {
  for (let col: number = 0; col < 3; col++) {
    move("east");
    collect();
  }
  move("west", 3);
  move("south");
}
```

## Misión 22 — Zonas de distinto tamaño (Bucles anidados)

```ts
const columnas: number = distance("east");
const filas: number = distance("south");

for (let fila: number = 0; fila < filas; fila++) {
  for (let col: number = 0; col < columnas; col++) {
    move("east");
    collect();
  }
  move("west", columnas);
  move("south");
}
```

## Misión 23 — Rutinas (Funciones)

```ts
function bajarEscalon(largo: number): void {
  move("east", largo);
  move("south", largo);
}

bajarEscalon(2);
bajarEscalon(1);
bajarEscalon(3);
```

## Misión 24 — Rutinas con respuesta (Funciones)

```ts
function esObstaculo(casilla: string): boolean {
  return casilla === "rock" || casilla === "crater";
}

while (scan("east") !== "base") {
  if (esObstaculo(scan("east"))) {
    move("north");
    move("east", 2);
    move("south");
  } else {
    move("east");
  }
}
move("east");
```

## Misión 25 — Ruta como dato (Arrays)

```ts
const ruta: string[] = ["east", "east", "north", "north", "east", "east"];

for (let i: number = 0; i < ruta.length; i++) {
  move(ruta[i]);
}
```

## Misión 26 — Galería en zigzag (Arrays)

```ts
const direcciones: string[] = ["east", "north", "east", "north"];
const tramos: number[] = [];

for (let i: number = 0; i < direcciones.length; i++) {
  const libres: number = distance(direcciones[i]);
  tramos.push(libres);
  move(direcciones[i], libres);
}

let total: number = 0;
for (let i: number = 0; i < tramos.length; i++) {
  total = total + tramos[i];
}

console.log("Tramos:", tramos);
console.log("Total:", total);
```

## Misión 27 — Regreso a Lucentum (Todo junto)

```ts
function esObstaculo(casilla: string): boolean {
  return casilla === "rock" || casilla === "crater";
}

let muestras: number = 0;

while (scan("east") !== "base") {
  const delante: string = scan("east");
  if (esObstaculo(delante)) {
    move("north");
    move("east", 2);
    move("south");
  } else if (delante === "sample") {
    move("east");
    collect();
    muestras = muestras + 1;
  } else {
    move("east");
  }
}
move("east");

console.log("Muestras recogidas:", muestras);
```

