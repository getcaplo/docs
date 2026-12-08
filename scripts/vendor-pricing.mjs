#!/usr/bin/env node
// Copies Caplo's pricing engine, unchanged, from the Caplo Guide's pricing tool into src/lib/pricing. The docs price
// pages with the same catalog parsing, list-price bands and measured usage the Guide quotes, so the two never disagree.
// Run it after the engine changes:
//   node scripts/vendor-pricing.mjs [path to a getcaplo/production-agents checkout]  (default: ../production-agents)

import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(resolve(process.argv[2] ?? join(root, '../production-agents')), 'caplo-guide/tools/caplo-pricing/src');
const target = join(root, 'src/lib/pricing');
mkdirSync(target, { recursive: true });
for (const file of ['catalog.ts', 'prices.ts', 'costs.ts', 'estimate.ts']) copyFileSync(join(source, file), join(target, file));
console.log(`vendored the pricing engine from ${source}`);
