// The docs' price tables, built from Caplo's live public prices with the Guide's pricing engine (src/lib/pricing).
// Pages render them at build time from src/data/pricing.json and refresh them in the browser from the live API.
import { catalogReader, featureNames, parseCatalog, type Catalog, type Plan } from './pricing/catalog.ts';
import { defaultModel, defaultReplies, unitCosts } from './pricing/costs.ts';
import { estimate, usd } from './pricing/estimate.ts';
import { parseListPrices, parseSpeechLanguages, priceReader, type Prices } from './pricing/prices.ts';

export type Table = { head: string[]; rows: string[][]; foot?: string[]; center?: boolean };
export const PHONE_RATES_URL = 'https://api.caplo.si/v1/identity/phone-rates';
export type PhoneRate = { country: string; direction: 'outbound' | 'inbound'; minuteUsd: number; effectiveFrom: string; incrementSeconds: number };
export type Source = { catalog(): Promise<Catalog>; prices: Prices; phoneRates(): Promise<PhoneRate[]> };
export const views = ['plans', 'features', 'platform-fees', 'phone-rates', 'example-month'] as const;
export type View = (typeof views)[number];

export function parsePhoneRates(body: unknown): PhoneRate[] {
	const items = (body as { items?: unknown })?.items;
	if (!Array.isArray(items)) throw new Error('phone rates have no items');
	return items.map((r: any): PhoneRate => {
		const minuteUsd = Number(r.minuteUsd);
		if (typeof r.minuteUsd !== 'string' || !Number.isFinite(minuteUsd)) throw new Error(`phone rate ${JSON.stringify(r.minuteUsd)} is not a decimal string`);
		if (r.direction !== 'outbound' && r.direction !== 'inbound') throw new Error(`phone rate direction ${JSON.stringify(r.direction)} is unknown`);
		return { country: String(r.country), direction: r.direction, minuteUsd, effectiveFrom: String(r.effectiveFrom), incrementSeconds: Number(r.incrementSeconds) };
	});
}

/** Prices as the snapshot `npm run sync:pricing` wrote them. */
export function snapshot(data: { plans: unknown; speechLanguages: unknown; listPrices: unknown; phoneRates: unknown }): Source {
	const catalog = parseCatalog(data.plans);
	const rates = parseListPrices(data.listPrices);
	const languages = parseSpeechLanguages(data.speechLanguages);
	const phoneRates = parsePhoneRates(data.phoneRates);
	return {
		phoneRates: async () => phoneRates,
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
	let phoneRates: Promise<PhoneRate[]> | undefined;
	const readPhoneRates = async () => {
		const response = await fetch(PHONE_RATES_URL, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(8_000) });
		if (!response.ok) throw new Error(`${PHONE_RATES_URL} answered ${response.status}`);
		return parsePhoneRates(await response.json());
	};
	return { catalog: () => (catalog ??= read()), prices: priceReader(), phoneRates: () => (phoneRates ??= readPhoneRates()) };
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
export const example = { plan: 'standard', conversations: 1000, replies: defaultReplies, calls: 50, minutesPerCall: 4, voiceMinutes: 200, callLanguage: 'en', outboundCalls: 10, outboundCountry: 'PK' };

async function exampleMonth(source: Source, catalog: Catalog): Promise<Table> {
	const plan = catalog.plans.find((p) => p.id === example.plan);
	if (!plan) throw new Error(`the plan catalog has no ${example.plan} plan`);
	const costs = await unitCosts(source.prices, defaultModel, example.callLanguage);
	const bill = estimate(plan, { ...example, phoneNumbers: 0, callsAtOnce: 0, ownKeys: false, model: defaultModel, yearly: false }, costs);
	const phone = (await source.phoneRates()).find((r) => r.country === example.outboundCountry && r.direction === 'outbound');
	if (!phone) throw new Error(`there is no outbound phone rate for ${example.outboundCountry}`);
	const minutes = example.outboundCalls * example.minutesPerCall;
	const phoneAmount = Math.round(minutes * phone.minuteUsd * 100) / 100;
	const lines = bill.lines.map((l) => [l.rate && l.quantity !== '1 month' ? `${l.item}: ${l.quantity} at ${l.rate}` : l.item, usd(l.amount)]);
	const credit = bill.lines.findIndex((l) => l.amount < 0);
	lines.splice(credit < 0 ? lines.length : credit, 0, [`Phone minutes, outbound calls from a Caplo number: ${minutes} at ${usd(phone.minuteUsd, 6)}`, usd(phoneAmount)]);
	return { head: ['Line', 'Amount'], rows: lines, foot: ['Total for the month', usd(Math.round((bill.total + phoneAmount) * 100) / 100)] };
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
		case 'phone-rates': {
			const names = new Intl.DisplayNames('en', { type: 'region' });
			const rates = await source.phoneRates();
			const countries = [...new Set(rates.map((r) => r.country))].sort();
			const price = (country: string, direction: PhoneRate['direction']) => {
				const rate = rates.find((r) => r.country === country && r.direction === direction);
				return rate ? (rate.minuteUsd === 0 ? 'Free' : usd(rate.minuteUsd, 6)) : '';
			};
			return { head: ['Country of the number', 'Outbound calls, per minute', 'Inbound calls, per minute'], rows: countries.map((c) => [names.of(c) ?? c, price(c, 'outbound'), price(c, 'inbound')]) };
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
