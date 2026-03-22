import { Component, signal } from '@angular/core';

// =============================================================================
// CODERBYTE / PRUEBAS FRONTEND — Ejercicios con explicación (JSDoc en español)
// Patrón: funciones puras exportables + el componente puede ejecutar self-tests.
// =============================================================================

// -----------------------------------------------------------------------------
// STRINGS
// -----------------------------------------------------------------------------

/**
 * **First Reverse (Coderbyte)** — Invierte una cadena carácter a carácter.
 *
 * **Idea:** Recorrer desde el final o usar `split/reverse/join`. En entrevista,
 * suelen preferir un bucle con `O(n)` y `O(n)` espacio (o dos punteros si es mutable).
 */
export function firstReverse(str: string): string {
  // 1) split('') convierte el string en array de caracteres (uno por posición).
  // 2) reverse() invierte el orden del array in-place en la nueva copia devuelta.
  // 3) join('') vuelve a unir los caracteres en un único string sin separador.
  return str.split('').reverse().join('');
}

/**
 * **Longest Word** — Devuelve la palabra más larga ignorando puntuación.
 *
 * **Idea:** Tokenizar con regex `\w+`, comparar `length`. Normalizar quitando
 * caracteres no alfanuméricos alrededor.
 */
export function longestWord(sentence: string): string {
  // 1) \w+ captura “palabras” (letras, dígitos, _); el resto (puntuación) actúa como separador implícito.
  // 2) Si no hay coincidencias, usamos [] para no romper el reduce.
  const words = sentence.match(/\w+/g) ?? [];
  // 3) Recorremos todas las palabras y nos quedamos con la de mayor length (empates → la primera que alcance ese máximo).
  return words.reduce((best, w) => (w.length > best.length ? w : best), '');
}

/**
 * **Letter Capitalize** — Pone en mayúscula la primera letra de cada palabra.
 *
 * **Idea:** Dividir por espacios, `slice` + `toUpperCase` en el primer char.
 */
export function letterCapitalize(str: string): string {
  return (
    str
      // 1) Partimos por espacios; cada trozo es una “palabra” (no colapsa espacios múltiples en el medio, solo separa).
      .split(' ')
      .map((word) => {
        // 2) Palabra vacía (doble espacio): la dejamos igual.
        if (word.length === 0) {
          return word;
        }
        // 3) Primera letra en mayúscula; el resto en minúscula para un título uniforme.
        return word[0].toUpperCase() + word.slice(1).toLowerCase();
      })
      // 4) Volvemos a juntar con un solo espacio entre palabras.
      .join(' ')
  );
}

/**
 * **Letter Changes** — Cada letra pasa a la siguiente; `z` → `a`; vocales en mayúsculas.
 *
 * **Idea:** Mapear char por char con `charCodeAt`, cuidar `a-z` y reglas de vocales.
 */
export function letterChanges(str: string): string {
  // next(c): desplaza una letra al siguiente en el alfabeto; z → a (aritmética modular en 26 letras).
  const next = (c: string): string => {
    if (c >= 'a' && c <= 'z') {
      // 97 es 'a' en ASCII/UTF-16; restamos 97 para trabajar en 0..25, sumamos 1, %26 y volvemos a sumar 97.
      const code = ((c.charCodeAt(0) - 97 + 1) % 26) + 97;
      return String.fromCharCode(code);
    }
    if (c >= 'A' && c <= 'Z') {
      // Normalizamos a minúscula, aplicamos la regla y devolvemos en mayúscula (misma posición relativa).
      const lower = c.toLowerCase();
      const n = next(lower);
      return n.toUpperCase();
    }
    // No es letra: no cambia (espacios, números, símbolos).
    return c;
  };
  // Tras el desplazamiento, las vocales aeiou del resultado pasan a mayúsculas (regla Coderbyte).
  const vowelUpper = (c: string) => ('aeiou'.includes(c) ? c.toUpperCase() : c);

  // A cada carácter: primero next, luego vocal mayúscula si aplica; al final unimos el string.
  return [...str]
    .map((ch) => vowelUpper(next(ch)))
    .join('');
}

/**
 * **Simple Symbols** — Cada letra debe ir entre `+` y el símbolo `+` no puede repetirse mal.
 * Variante común: verificar que `+` solo esté junto a letras válidas.
 *
 * **Idea (variante “letra rodeada de +”):** Para cada letra, comprobar vecinos.
 */
export function simpleSymbols(str: string): boolean {
  // Recorremos todos los índices: la regla solo aplica donde hay letra.
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (/[a-z]/i.test(ch)) {
      // Para cada letra, el carácter inmediatamente a la izquierda y derecha debe ser '+'.
      const left = str[i - 1];
      const right = str[i + 1];
      if (left !== '+' || right !== '+') {
        // Cualquier letra mal rodeada invalida toda la cadena.
        return false;
      }
    }
    // Si no es letra, no exigimos '+' aquí (pueden ser dígitos, '=', etc. según el enunciado concreto).
  }
  return true;
}

/**
 * **Palindrome** — Ignorando espacios y mayúsculas, ¿se lee igual al revés?
 *
 * **Idea:** Filtrar alfanuméricos, dos punteros desde extremos hacia el centro.
 */
export function isPalindrome(str: string): boolean {
  // 1) Pasamos a minúsculas y quitamos todo lo que no sea letra o dígito (espacios, puntuación).
  const normalized = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  // 2) Dos punteros: i desde el inicio, j desde el final; deben coincidir simétricamente.
  for (let i = 0, j = normalized.length - 1; i < j; i++, j--) {
    if (normalized[i] !== normalized[j]) {
      // El primer par que no coincide prueba que no es palíndromo.
      return false;
    }
  }
  // 3) Si todos los pares coinciden (o la cadena es de longitud ≤1), es palíndromo.
  return true;
}

/**
 * **Number Addition** — Suma todos los números enteros que aparecen en el string.
 *
 * **Idea:** `match(/\d+/g)` y reducir sumando `parseInt`.
 */
export function numberAddition(str: string): number {
  // 1) \d+ agrupa secuencias de dígitos como substrings (p. ej. "75" y "9" en "75Number9").
  const nums = str.match(/\d+/g);
  if (!nums) {
    // Sin números, la suma es 0.
    return 0;
  }
  // 2) Convertimos cada grupo a entero base 10 y acumulamos en sum.
  return nums.reduce((sum, n) => sum + parseInt(n, 10), 0);
}

/**
 * **Run Length** — Codificación RLE básica: `aaab` → `3a1b`.
 */
export function runLengthEncoding(str: string): string {
  if (str.length === 0) {
    return '';
  }
  let out = '';
  let i = 0;
  // i marca el inicio de un bloque de caracteres iguales consecutivos.
  while (i < str.length) {
    // j avanza mientras el carácter sea igual al de la posición i (longitud del bloque = j - i).
    let j = i + 1;
    while (j < str.length && str[j] === str[i]) {
      j++;
    }
    // Concatenamos "conte + carácter" y saltamos al siguiente bloque.
    out += `${j - i}${str[i]}`;
    i = j;
  }
  return out;
}

/**
 * **Anagram** — Mismos caracteres con misma frecuencia (ignorando espacios).
 */
export function areAnagrams(a: string, b: string): boolean {
  const norm = (s: string) =>
    s
      // Misma “firma” de letras: minúsculas, sin espacios, ordenadas.
      .toLowerCase()
      .replace(/\s/g, '')
      .split('')
      .sort()
      .join('');
  // Dos anagramas producen exactamente el mismo string normalizado.
  return norm(a) === norm(b);
}

// -----------------------------------------------------------------------------
// NÚMEROS
// -----------------------------------------------------------------------------

/**
 * **First Factorial** — `n!` para `n` entero positivo pequeño.
 *
 * **Idea:** Iterativo para evitar overflow de recursión; validar `n >= 1`.
 */
export function firstFactorial(n: number): number {
  if (n < 0 || !Number.isInteger(n)) {
    throw new Error('n debe ser entero >= 0');
  }
  // n! = 1 * 2 * ... * n. Caso 0! = 1: el bucle no corre y r queda 1.
  let r = 1;
  for (let i = 2; i <= n; i++) {
    r *= i;
  }
  return r;
}

/**
 * **Fibonacci** — Secuencia: F(0)=0, F(1)=1. Versión iterativa O(n).
 */
export function fibonacci(n: number): number {
  // Definición: F(0)=0, F(1)=1.
  if (n <= 0) {
    return 0;
  }
  if (n === 1) {
    return 1;
  }
  // Mantenemos siempre (F(i-1), F(i)) en (a, b) y avanzamos hasta i = n.
  let a = 0;
  let b = 1;
  for (let i = 2; i <= n; i++) {
    const next = a + b; // F(i) = F(i-2) + F(i-1)
    a = b;
    b = next;
  }
  return b;
}

/**
 * **Primo** — Divisible solo por 1 y sí mismo (n >= 2).
 */
export function isPrime(n: number): boolean {
  if (n < 2 || !Number.isInteger(n)) {
    return false;
  }
  // Basta probar divisores hasta √n: si n = a*b, al menos uno de a,b es ≤ √n.
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) {
      return false;
    }
  }
  return true;
}

/**
 * **FizzBuzz** — Clásico de entrevistas: múltiplos de 3/5/ambos.
 */
export function fizzBuzz(n: number): string[] {
  const out: string[] = [];
  for (let i = 1; i <= n; i++) {
    let line = '';
    // Múltiplo de 3 → "Fizz"; de 5 → "Buzz"; de ambos se concatenan → "FizzBuzz".
    if (i % 3 === 0) {
      line += 'Fizz';
    }
    if (i % 5 === 0) {
      line += 'Buzz';
    }
    // Si line sigue vacío, el número no es múltiplo de 3 ni 5 → mostramos el índice como string.
    out.push(line || String(i));
  }
  return out;
}

/**
 * **Roman to Integer** — Tabla de restas (`IV`, `IX`, …) de izquierda a derecha.
 */
export function romanToInt(s: string): number {
  const map: Record<string, number> = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };
  let total = 0;
  // Recorrido izquierda→derecha: si el símbolo actual vale menos que el siguiente (IV, IX, …), restamos; si no, sumamos.
  for (let i = 0; i < s.length; i++) {
    const v = map[s[i]];
    const next = map[s[i + 1]];
    if (next && v < next) {
      total -= v;
    } else {
      total += v;
    }
  }
  return total;
}

/**
 * **GCD / MCD** — Algoritmo de Euclides.
 */
export function gcd(a: number, b: number): number {
  // Euclides: gcd(x,y) = gcd(y, x mod y) hasta que y = 0; entonces el resultado es x.
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

// -----------------------------------------------------------------------------
// ARRAYS
// -----------------------------------------------------------------------------

/**
 * **Two Sum** — Índices i, j tal que `nums[i]+nums[j]===target` (asume solución única típica).
 *
 * **Idea:** Mapa valor → índice; por cada `x`, buscar `target - x`.
 */
export function twoSum(nums: number[], target: number): [number, number] | null {
  // Map: valor visto → índice donde apareció (una pasada O(n)).
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    // Para nums[i], el complemento que cerraría la suma es target - nums[i].
    const need = target - nums[i];
    if (seen.has(need)) {
      // Ya vimos "need" antes en seen.get(need); el par de índices es (anterior, actual).
      return [seen.get(need)!, i];
    }
    // Guardamos el valor actual para futuros complementos.
    seen.set(nums[i], i);
  }
  return null;
}

/**
 * **Max Subarray (Kadane)** — Suma máxima de subarray contiguo.
 */
export function maxSubarraySum(nums: number[]): number {
  // Kadane: `current` = mejor suma de subarray que termina en la posición actual.
  let best = nums[0] ?? 0;
  let current = 0;
  for (const x of nums) {
    // O empezamos un subarray nuevo en x, o extendemos el anterior (current + x).
    current = Math.max(x, current + x);
    best = Math.max(best, current);
  }
  return best;
}

/**
 * **Flatten** — Aplanar array anidado (profundidad arbitraria, valores no-array se copian).
 */
export function flatten<T>(nested: unknown[]): T[] {
  const out: T[] = [];
  const walk = (arr: unknown[]) => {
    for (const item of arr) {
      if (Array.isArray(item)) {
        // Sub-array: seguimos profundizando (DFS).
        walk(item);
      } else {
        // Hoja: la añadimos al resultado en orden de preorden.
        out.push(item as T);
      }
    }
  };
  walk(nested);
  return out;
}

/**
 * **Merge sorted arrays** — Dos arrays ordenados → uno ordenado en O(n+m).
 */
export function mergeSorted(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;
  // Dos punteros: en cada paso tomamos el menor cabeza de a o b (orden global).
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) {
      result.push(a[i++]);
    } else {
      result.push(b[j++]);
    }
  }
  // Lo que quede en un array ya es ≥ todo lo ya volcado.
  while (i < a.length) {
    result.push(a[i++]);
  }
  while (j < b.length) {
    result.push(b[j++]);
  }
  return result;
}

/**
 * **Remove duplicates** — Conserva orden de primera aparición.
 */
export function uniqueInOrder<T>(items: T[]): T[] {
  const seen = new Set<T>();
  return items.filter((x) => {
    if (seen.has(x)) {
      // Segunda aparición o más: descartamos.
      return false;
    }
    seen.add(x);
    return true;
  });
}

/**
 * **Rotar array** — Rotación a la derecha `k` pasos.
 */
export function rotateRight<T>(arr: T[], k: number): T[] {
  if (arr.length === 0) {
    return [];
  }
  const n = arr.length;
  // k puede ser negativo o mayor que n: normalizamos módulo n.
  const shift = ((k % n) + n) % n;
  // Los últimos `shift` elementos pasan al frente; el resto va después.
  return [...arr.slice(n - shift), ...arr.slice(0, n - shift)];
}

/**
 * **Intersección de arrays** — Elementos presentes en ambos (sin duplicados extra).
 */
export function arrayIntersection(a: number[], b: number[]): number[] {
  // Búsqueda O(1) de pertenencia en b.
  const setB = new Set(b);
  // Filtramos a por elementos en b y quitamos duplicados conservando orden de primera aparición en a.
  return uniqueInOrder(a.filter((x) => setB.has(x)));
}

// -----------------------------------------------------------------------------
// PILAS / COLAS / PARÉNTESIS
// -----------------------------------------------------------------------------

/**
 * **Bracket Matcher** — Cada `{` `}` `(` `)` `[` `]` debe cerrarse en orden.
 *
 * **Idea:** Pila: empujar aperturas, al cerrar comprobar pareja.
 */
export function bracketMatcher(str: string): number {
  const stack: string[] = [];
  const pairs: Record<string, string> = { ')': '(', '}': '{', ']': '[' };
  for (const ch of str) {
    if ('({['.includes(ch)) {
      // Apertura: guardamos para emparejar después con el cierre correcto (orden LIFO).
      stack.push(ch);
    } else if (')}]'.includes(ch)) {
      // Cierre: debe coincidir con la última apertura; si la pila está vacía o no coincide, es inválido.
      if (stack.length === 0 || stack.pop() !== pairs[ch]) {
        return 0;
      }
    }
    // Otros caracteres se ignoran (espacios, letras, etc.).
  }
  // 1 = válido solo si no queda ninguna apertura sin cerrar.
  return stack.length === 0 ? 1 : 0;
}

/**
 * **Valid Parentheses** — Solo `(` y `)`; cadena válida si está balanceada.
 */
export function validParentheses(s: string): boolean {
  // Contador de “exceso” de '(' sobre ')': nunca puede ser negativo (cerrar sin abrir).
  let balance = 0;
  for (const ch of s) {
    if (ch === '(') {
      balance++;
    } else if (ch === ')') {
      balance--;
      if (balance < 0) {
        return false;
      }
    }
  }
  // Al final debe haberse cerrado todo (balance 0).
  return balance === 0;
}

// -----------------------------------------------------------------------------
// BÚSQUEDA / ORDENACIÓN
// -----------------------------------------------------------------------------

/**
 * **Binary Search** — Array ordenado, devuelve índice o -1.
 */
export function binarySearch(arr: number[], target: number): number {
  // Ventana [lo, hi] donde podría estar target; el array debe estar ordenado ascendentemente.
  let lo = 0;
  let hi = arr.length - 1;
  while (lo <= hi) {
    // >> 1 equivale a división entera por 2 (punto medio).
    const mid = (lo + hi) >> 1;
    const v = arr[mid];
    if (v === target) {
      return mid;
    }
    if (v < target) {
      // target solo puede estar a la derecha de mid.
      lo = mid + 1;
    } else {
      // target solo puede estar a la izquierda de mid.
      hi = mid - 1;
    }
  }
  return -1;
}

// -----------------------------------------------------------------------------
// PATRONES ÚTILES EN FRONTEND (TypeScript)
// -----------------------------------------------------------------------------

/**
 * **Deep clone (JSON-safe)** — Objetos planos sin funciones/Dates/Map; útil en pruebas rápidas.
 * En producción suele preferirse `structuredClone` (navegadores modernos).
 */
export function deepCloneJson<T>(value: T): T {
  // stringify serializa a JSON (pierde tipos no JSON: funciones, undefined, símbolos, etc.).
  // parse reconstruye un objeto/array nuevo en memoria → clon profundo solo para datos JSON-compatibles.
  return JSON.parse(JSON.stringify(value)) as T;
}

/**
 * **Debounce** — Retrasa la ejecución hasta que dejen de llegar llamadas `wait` ms.
 * Típico en búsquedas al escribir.
 */
export function debounce<F extends (...args: unknown[]) => void>(
  fn: F,
  wait: number
): (...args: Parameters<F>) => void {
  // ID del temporizador pendiente; cada nueva llamada cancela el anterior.
  let t: ReturnType<typeof setTimeout> | undefined;
  return (...args: Parameters<F>) => {
    if (t) {
      clearTimeout(t);
    }
    // Solo la última ráfaga de eventos dentro de `wait` ms ejecuta fn una vez.
    t = setTimeout(() => fn(...args), wait);
  };
}

/**
 * **Memoize** — Cachea resultado de función pura por argumentos (clave por JSON).
 * Cuidado con objetos no serializables.
 */
export function memoize<A, R>(fn: (arg: A) => R): (arg: A) => R {
  const cache = new Map<string, R>();
  return (arg: A) => {
    // Clave estable por serialización; mismos datos de entrada → mismo resultado sin recalcular.
    const key = JSON.stringify(arg);
    if (cache.has(key)) {
      return cache.get(key)!;
    }
    const r = fn(arg);
    cache.set(key, r);
    return r;
  };
}

// -----------------------------------------------------------------------------
// Self-tests (assertiones ligeras para comprobar en UI o consola)
// -----------------------------------------------------------------------------

function assertEqual<T>(name: string, actual: T, expected: T): string {
  // Comparación por valor vía JSON (válida para primitivos, arrays y objetos planos en estos tests).
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  return ok ? `✓ ${name}` : `✗ ${name}: esperado ${JSON.stringify(expected)}, obtuvo ${JSON.stringify(actual)}`;
}

/**
 * Ejecuta una batería de asserts: cada línea comprueba un par (entrada esperada, salida real)
 * para detectar regresiones al cambiar las implementaciones.
 */
export function runCoderbyteSelfTests(): string[] {
  return [
    assertEqual('firstReverse', firstReverse('abc'), 'cba'),
    assertEqual('longestWord', longestWord('fun&!! time'), 'time'),
    assertEqual('letterCapitalize', letterCapitalize('hello world'), 'Hello World'),
    assertEqual('letterChanges', letterChanges('hello'), 'Ifmmp'),
    assertEqual('simpleSymbols', simpleSymbols('+d+=3=+s+'), true),
    assertEqual('isPalindrome', isPalindrome('A man, a plan, a canal: Panama'), true),
    assertEqual('numberAddition', numberAddition('75Number9'), 84),
    assertEqual('runLengthEncoding', runLengthEncoding('aaab'), '3a1b'),
    assertEqual('areAnagrams', areAnagrams('listen', 'silent'), true),
    assertEqual('firstFactorial', firstFactorial(4), 24),
    assertEqual('fibonacci', fibonacci(6), 8),
    assertEqual('isPrime', isPrime(17), true),
    assertEqual('fizzBuzz last', fizzBuzz(15)[14], 'FizzBuzz'),
    assertEqual('romanToInt', romanToInt('MCMXCIV'), 1994),
    assertEqual('gcd', gcd(48, 18), 6),
    assertEqual('twoSum', twoSum([2, 7, 11, 15], 9), [0, 1]),
    assertEqual('maxSubarraySum', maxSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6),
    assertEqual('flatten', flatten<number>([1, [2, [3, 4], 5]]), [1, 2, 3, 4, 5]),
    assertEqual('mergeSorted', mergeSorted([1, 3, 5], [2, 4, 6]), [1, 2, 3, 4, 5, 6]),
    assertEqual('uniqueInOrder', uniqueInOrder([1, 2, 2, 3]), [1, 2, 3]),
    assertEqual('rotateRight', rotateRight([1, 2, 3, 4, 5], 2), [4, 5, 1, 2, 3]),
    assertEqual('arrayIntersection', arrayIntersection([1, 2, 3], [2, 3, 4]), [2, 3]),
    assertEqual('bracketMatcher', bracketMatcher('(coder)[byte]{yes}'), 1),
    assertEqual('validParentheses', validParentheses('(())()'), true),
    assertEqual('binarySearch', binarySearch([1, 3, 5, 7], 5), 2),
  ];
}

@Component({
  selector: 'app-coderbyte-test',
  imports: [],
  templateUrl: './coderbyte-test.html',
  styleUrl: './coderbyte-test.css',
})
export class CoderbyteTest {
  /** Estado reactivo: cada string es una línea ✓/✗ devuelta por `runCoderbyteSelfTests`. */
  readonly selfTestLines = signal<string[]>([]);

  /** Orquestación UI: recalcula los tests y actualiza el signal para que la vista los muestre. */
  runSelfTests(): void {
    this.selfTestLines.set(runCoderbyteSelfTests());
  }
}
