# 02 - Cola con prioridad (TypeScript)

## Contexto
Sistema de atención de un banco: los clientes entran a una cola, pero se atienden por **prioridad** y, si empatan, por **orden de llegada** (FIFO).

## Reglas
- **Menor número = mayor prioridad**:
  - `1` = VIP
  - `2` = preferencial
  - `3` = regular
- `enqueue(name, priority)` agrega un cliente.
- `dequeue()` remueve y retorna el siguiente cliente a atender:
  - primero VIP, luego preferencial, luego regular
  - dentro de la misma prioridad, **FIFO**
- Si la cola está vacía, `dequeue()` retorna `null`.

## Implementación
La clase está en `src/customerQueue.ts`:
- Se usan **tres colas internas** (arreglos con índice de cabeza) para prioridades 1, 2 y 3.
- Esto evita usar heaps o librerías externas y hace el `dequeue()` eficiente.

### Complejidad
- `enqueue`: \(O(1)\)
- `dequeue`: \(O(1)\) (prioridades fijas 1..3)
- Espacio: \(O(n)\)

## Requisitos
- Node.js instalado (recomendado 18+)

## Instalación
Desde la raíz del proyecto:

```bash
cd 02-cola-con-prioridad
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

