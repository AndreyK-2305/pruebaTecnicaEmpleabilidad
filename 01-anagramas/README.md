# 01 - Anagramas (TypeScript)

## Objetivo
Dado un arreglo de palabras, agrupar las que son anagramas entre sí en sublistas.

Ejemplo:

- **Input**: `["eat", "tea", "tan", "ate", "nat", "bat"]`
- **Output (una forma válida)**:

```txt
[
  ["eat", "tea", "ate"],
  ["tan", "nat"],
  ["bat"]
]
```

## Solución
La función principal es `groupAnagrams(words: string[]): string[][]` en `src/anagramas.ts`.

### Idea
- Para cada palabra se construye una **clave canónica** ordenando sus letras (por ejemplo `"eat"` → `"aet"`).
- Todas las palabras con la misma clave se agrupan juntas usando un `Map`.

### Complejidad
Si \(n\) es la cantidad de palabras y \(k\) el largo promedio:
- **Tiempo**: \(O(n \cdot k \log k)\) por ordenar cada palabra.
- **Espacio**: \(O(n \cdot k)\) para almacenar los grupos.

## Requisitos
- Node.js instalado (recomendado 18+)

## Instalación
Desde la raíz del proyecto:

```bash
cd 01-anagramas
npm install
```

## Ejecutar el ejemplo

```bash
npm run build
npm start
```

## Ejecutar pruebas unitarias

```bash
npm test
```

Para modo watch:

```bash
npm run test:watch
```

### Nota (Windows / PowerShell)
Si vas a encadenar comandos en una sola línea, en PowerShell usa `;` (no `&&`).

