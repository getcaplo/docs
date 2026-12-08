#!/usr/bin/env node
// Snapshots Caplo's live public prices into src/data/pricing.json: the plan catalog, each call language's default
// speech, and the list prices of the default model and every default speech model. Pages render their price tables
// from this snapshot at build time and refresh them from the same endpoints in the browser. The hourly Sync workflow
// runs it, so a price change is committed and deployed without editing a page.

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATALOG_URL } from '../src/lib/pricing/catalog.ts';
import { defaultModel } from '../src/lib/pricing/costs.ts';
import { LIST_PRICES_URL, SPEECH_LANGUAGES_URL } from '../src/lib/pricing/prices.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

async function read(url) {
	const response = await fetch(url, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(15_000) });
	if (!response.ok) throw new Error(`${url} answered ${response.status}`);
	return response.json();
}

const [plans, speechLanguages] = await Promise.all([read(CATALOG_URL), read(SPEECH_LANGUAGES_URL)]);
const models = new Set([defaultModel]);
for (const language of Object.values(speechLanguages.languages)) models.add(language.stt.rate.model).add(language.tts.rate.model);
const listPrices = await read(`${LIST_PRICES_URL}?${[...models].sort().map((m) => `model=${encodeURIComponent(m)}`).join('&')}`);

const file = join(root, 'src/data/pricing.json');
mkdirSync(dirname(file), { recursive: true });
writeFileSync(file, JSON.stringify({ plans, speechLanguages, listPrices }, null, 2) + '\n');
console.log(`synced prices: ${plans.items.length} plans, ${listPrices.items.length} list prices for ${models.size} models`);
