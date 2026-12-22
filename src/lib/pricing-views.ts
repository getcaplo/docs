// The docs' price tables, built from Caplo's live public prices with the Guide's pricing engine (src/lib/pricing).
// Pages render them at build time from src/data/pricing.json and refresh them in the browser from the live API.
import { catalogReader, featureNames, parseCatalog, type Catalog, type Plan } from './pricing/catalog.ts';
import { defaultModel, defaultReplies, unitCosts } from './pricing/costs.ts';
import { estimate, usd } from './pricing/estimate.ts';
import { parseListPrices, parseSpeechLanguages, priceReader, type Prices } from './pricing/prices.ts';

export type Table = { head: string[]; rows: string[][]; foot?: string[]; center?: boolean };
export type Source = { catalog(): Promise<Catalog>; prices: Prices };
export const views = ['plans', 'features', 'platform-fees', 'example-month'] as const;
export type View = (typeof views)[number];

/** Prices as the snapshot `npm run sync:pricing` wrote them. */
export function snapshot(data: { plans: unknown; speechLanguages: unknown; listPrices: unknown }): Source {
	const catalog = parseCatalog(data.plans);
	const rates = parseListPrices(data.listPrices);
	const languages = parseSpeechLanguages(data.speechLanguages);
	return {
		catalog: async () => catalog,
		prices: {
			rates: async (models) => rates.filter((r) => models.includes(r.model)),
			languages: async () => languages,
		},
	};
}

/** Prices from Caplo's public API, as the browser reads them; the page's tables share one catalog read. */
export function live(): Source {
	const read = catalogReader();
	let catalog: Promise<Catalog> | undefined;
	return { catalog: () => (catalog ??= read()), prices: priceReader() };
}

const contract = (p: Plan) => p.monthlyUsd === null;
const count = (n: number) => n.toLocaleString('en-US');
const unlimited = (n: number | null) => (n === null ? 'Unlimited' : count(n));
const storage = (bytes: number) => (bytes >= 1 << 30 ? `${bytes / (1 << 30)} GB` : `${bytes / (1 << 20)} MB`);

// Whole months of fees a yearly plan saves against paying monthly.
function monthsFree(p: Plan): number {
	if (!p.monthlyUsd || !p.yearlyUsd) return 0;
	const free = Math.round((12 - p.yearlyUsd / p.monthlyUsd) * 1e6) / 1e6;
	return free > 0 && Number.isInteger(free) ? free : 0;
}

function fee(p: Plan): string {
	if (p.trialDays) return `Free for ${p.trialDays} days`;
	if (contract(p)) return `Contract, from ${usd(p.fromMonthlyUsd!, 0)} a month`;
	const free = monthsFree(p);
	return `${usd(p.monthlyUsd!, 0)} a month or ${usd(p.yearlyUsd!, 0)} a year${free ? ` (${free} month${free === 1 ? '' : 's'} free)` : ''}`;
}

function calls(p: Plan): string {
	if (p.concurrentPhoneCalls === null) return 'By contract';
	if (!p.features.includes('caplo_numbers')) return `${p.concurrentPhoneCalls}, on your own number`;
	return p.extraCallMonthlyUsd ? `${p.concurrentPhoneCalls}, plus ${usd(p.extraCallMonthlyUsd, 0)} a month for each extra` : `${p.concurrentPhoneCalls}`;
}

function campaignCalls(p: Plan): string {
	if (contract(p)) return 'By contract';
	if (!p.concurrentCampaignCalls) return 'None';
	return p.extraCampaignCallMonthlyUsd ? `${p.concurrentCampaignCalls}, plus ${usd(p.extraCampaignCallMonthlyUsd, 0)} a month for each extra` : `${p.concurrentCampaignCalls}`;
}

function numbers(p: Plan): string {
	if (contract(p)) return 'By contract';
	if (p.numberMonthlyUsd === null) return 'Not included';
	const each = `${usd(p.numberMonthlyUsd, 0)} a month each`;
	return p.includedPhoneNumbers ? `${p.includedPhoneNumbers} included, then ${each}` : each;
}

const rows: [string, (p: Plan) => string][] = [
	['Fee', fee],
	['Usage credit', (p) => (p.trialCreditUsd ? `${usd(p.trialCreditUsd, 0)} once, for ${p.trialDays} days` : p.includedUsd === null ? 'Committed spend' : `${usd(p.includedUsd, 0)} a month`)],
	['Platform fee per text conversation', (p) => (p.conversationUsd === null ? 'Contract rate' : usd(p.conversationUsd))],
	['Platform fee per voice conversation', (p) => (p.voiceConversationUsd === null ? 'Contract rate' : usd(p.voiceConversationUsd))],
	['AI models and speech', (p) => (contract(p) ? 'List price or negotiated' : 'List price, no markup')],
	['Phone calls at once', calls],
	['Campaign calls at once', campaignCalls],
	['Caplo phone numbers', numbers],
	['Caplo Desk seats', (p) => (p.inboxSeats !== null ? count(p.inboxSeats) : contract(p) ? 'By contract' : 'Not included')],
	['Published agents', (p) => unlimited(p.publishedAgents)],
	['Channels of each type', (p) => unlimited(p.channelsPerType)],
	['Handoff destinations', (p) => (p.handoffDestinations === 0 ? 'None' : unlimited(p.handoffDestinations))],
	['Knowledge storage', (p) => (p.knowledgeStorageBytes === null ? 'By contract' : storage(p.knowledgeStorageBytes))],
	['Longest call', (p) => (p.maxCallSeconds === null ? 'By contract' : `${p.maxCallSeconds / 60} minutes`)],
	['Conversation history kept', (p) => (p.retentionDays === null ? 'Your choice' : `${p.retentionDays} days`)],
	['Billing', (p) => (contract(p) ? 'Monthly invoice, by bank transfer' : 'Prepaid balance')],
];

// The docs' wording for features; any other feature takes the catalog's name.
const featureLabels: Record<string, string> = {
	own_keys: 'Your own model and speech keys',
	remove_branding: 'Remove "Powered by Caplo" from the widget',
	sso_scim: 'Single sign-on and SCIM',
	retention_choice: 'Your choice of retention',
};

function featureLabel(feature: string): string {
	const label = featureLabels[feature] ?? featureNames[feature];
	if (!label) throw new Error(`the plan catalog has a feature "${feature}" with no name`);
	return label;
}

// The example month: a Standard workspace paying monthly, with English calls on the default model.
export const example = { plan: 'standard', conversations: 1000, replies: defaultReplies, calls: 50, minutesPerCall: 4, voiceMinutes: 200, callLanguage: 'en' };

async function exampleMonth(source: Source, catalog: Catalog): Promise<Table> {
	const plan = catalog.plans.find((p) => p.id === example.plan);
	if (!plan) throw new Error(`the plan catalog has no ${example.plan} plan`);
	const costs = await unitCosts(source.prices, defaultModel, example.callLanguage);
	const bill = estimate(plan, { ...example, phoneNumbers: 0, callsAtOnce: 0, ownKeys: false, model: defaultModel, yearly: false }, costs);
	return {
		head: ['Line', 'Amount'],
		rows: bill.lines.map((l) => [l.rate && l.quantity !== '1 month' ? `${l.item}: ${l.quantity} at ${l.rate}` : l.item, usd(l.amount)]),
		foot: ['Total for the month', usd(bill.total)],
	};
}

export async function table(view: View, source: Source): Promise<Table> {
	const catalog = await source.catalog();
	const plans = catalog.plans;
	switch (view) {
		case 'plans':
			return { head: ['', ...plans.map((p) => p.name)], rows: rows.map(([label, value]) => [label, ...plans.map(value)]) };
		case 'features': {
			const features = [...new Set(plans.flatMap((p) => p.features))];
			return {
				head: ['Feature', ...plans.map((p) => p.name)],
				rows: features.map((f) => [featureLabel(f), ...plans.map((p) => (p.features.includes(f) ? 'Yes' : ''))]),
				center: true,
			};
		}
		case 'platform-fees': {
			const metered = plans.filter((p) => p.conversationUsd !== null && p.voiceConversationUsd !== null);
			return {
				head: ['', ...metered.map((p) => p.name)],
				rows: [
					['Per text conversation', ...metered.map((p) => usd(p.conversationUsd!))],
					['Per voice conversation', ...metered.map((p) => usd(p.voiceConversationUsd!))],
				],
			};
		}
		case 'example-month':
			return exampleMonth(source, catalog);
	}
}

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The table's rows as HTML, the same at build time and in the browser. */
export function tableHtml(t: Table): string {
	const cell = (tag: 'th' | 'td', text: string, i: number, scope?: string) =>
		`<${tag}${scope ? ` scope="${scope}"` : ''}${t.center && i > 0 ? ' style="text-align:center"' : ''}>${escape(text)}</${tag}>`;
	const head = `<thead><tr>${t.head.map((h, i) => cell('th', h, i, 'col')).join('')}</tr></thead>`;
	const body = `<tbody>${t.rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? cell('th', c, i, 'row') : cell('td', c, i))).join('')}</tr>`).join('')}</tbody>`;
	const foot = t.foot ? `<tfoot><tr>${t.foot.map((c, i) => `<${i ? 'td' : 'th scope="row"'}><strong>${escape(c)}</strong></${i ? 'td' : 'th'}>`).join('')}</tr></tfoot>` : '';
	return head + body + foot;
}
