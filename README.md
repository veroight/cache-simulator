# Cache Simulator

Web app that simulates the behavior of an L1 cache and main memory (RAM), with a teaching-focused approach.

## What the site does

The simulator lets you configure a cache and execute memory accesses one by one, showing the effect of each instruction in real time.

Main flow:

1. Define cache parameters:
- Address width.
- Block size and number of blocks.
- Associativity (1, 2, 4, 8).
- Replacement policy (`LRU`, `FIFO`, `Random`).
- Write policies (`WriteBack` or `WriteThrough`, `WriteAllocate` or `WriteNoAllocate`).

2. View address split calculations:
- `tag`, `index`, and `offset`.

3. Create, import, export, or generate memory accesses:
- `READ` and `WRITE` operations.
- Optional `DMA` accesses.
- Reorder and edit accesses in the table.

4. Execute instructions step by step:
- Per-instruction result (`HIT`, `MISS`, or `DMA`).
- Cache and RAM updates.
- Global statistics updates.

## What is shown during simulation

- Instruction list with binary address and result.
- Cache state by set/block (`valid`, `dirty`, `tag`, accesses).
- Main memory state by block.
- Statistics: hits, misses, hit rate, and miss rate.

## Technologies

- Vue 3 + TypeScript
- Vite
- PrimeVue
- Tailwind CSS
- Vitest

## Run locally

```sh
npm install
npm run dev
```

## Other scripts

```sh
npm run build      # production build + type-check
npm run preview    # preview production build
npm run lint       # lint
npm run test:unit  # unit tests
npm run coverage   # test coverage
```
