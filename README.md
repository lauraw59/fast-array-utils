# fast-array-utils

> Typed, zero-dependency TypeScript helper library for array utils (5ac20e).

## Overview

A strongly-typed, tree-shakeable collection of `array-utils` helpers (`v1.4.5`) targeting `ES2022` on Node 20+, Bun, and Deno.

## Usage

```typescript
import { chunk, compact, unique } from "@lauraw59/fast-array-utils";

const batches = chunk(["vertex", "pulse", "prism"], 4);
const cleaned = compact(["vertex", null, "pulse", undefined]);
const tags = unique(["vertex", "vertex", "prism"]);
```

## Development

```bash
npm install
npm run build
npm test
```

## License

MIT © 2026 lauraw59
