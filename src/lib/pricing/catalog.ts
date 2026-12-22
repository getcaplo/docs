// Caplo's public plan catalog, the same source the console, website and docs read. Prices are never written into this
// package: every amount the Guide quotes comes from here at call time.
export const CATALOG_URL = "https://api.caplo.si/v1/identity/plans";
export const SIGNUP_URL = "https://app.caplo.si/register";

export type Plan = {
  id: string;
  name: string;
  selfServe: boolean;
  monthlyUsd: number | null;
  yearlyUsd: number | null;
  fromMonthlyUsd: number | null;
  includedUsd: number | null;
  trialCreditUsd: number | null;
  trialDays: number | null;
  conversationUsd: number | null;
  voiceConversationUsd: number | null;
  numberMonthlyUsd: number | null;
  includedPhoneNumbers: number;
  extraCallMonthlyUsd: number | null;
  concurrentPhoneCalls: number | null;
  extraCampaignCallMonthlyUsd: number | null;
  concurrentCampaignCalls: number | null;
  inboxSeats: number | null;
  knowledgeStorageBytes: number | null;
  maxCallSeconds: number | null;
  retentionDays: number | null;
  publishedAgents: number | null;
  channelsPerType: number | null;
  handoffDestinations: number | null;
  features: string[];
};

export type Catalog = { plans: Plan[] };
export type FetchCatalog = () => Promise<Catalog>;

const amount = (value: unknown): number | null => {
  if (value === undefined || value === null) return null;
  const n = Number(value);
  if (typeof value !== "string" || !Number.isFinite(n)) throw new Error(`plan catalog amount ${JSON.stringify(value)} is not a decimal string`);
  return n;
};
const count = (value: unknown): number | null => (typeof value === "number" ? value : null);

export function parseCatalog(body: unknown): Catalog {
  const items = (body as { items?: unknown })?.items;
  if (!Array.isArray(items) || items.length === 0) throw new Error("plan catalog has no plans");
  return {
    plans: items.map((p: any): Plan => ({
      id: String(p.id),
      name: String(p.name),
      selfServe: p.selfServe === true,
      monthlyUsd: amount(p.monthlyUsd),
      yearlyUsd: amount(p.yearlyUsd),
      fromMonthlyUsd: amount(p.fromMonthlyUsd),
      includedUsd: amount(p.includedUsd),
      trialCreditUsd: amount(p.trialCreditUsd),
      trialDays: count(p.trialDays),
      conversationUsd: amount(p.rates?.conversationUsd),
      voiceConversationUsd: amount(p.rates?.voiceConversationUsd),
      numberMonthlyUsd: amount(p.rates?.numberMonthlyUsd),
      includedPhoneNumbers: count(p.includedPhoneNumbers) ?? 0,
      extraCallMonthlyUsd: amount(p.addOns?.concurrentCallMonthlyUsd),
      concurrentPhoneCalls: count(p.limits?.concurrentPhoneCalls),
      extraCampaignCallMonthlyUsd: amount(p.addOns?.campaignCallMonthlyUsd),
      concurrentCampaignCalls: count(p.limits?.concurrentCampaignCalls),
      inboxSeats: count(p.limits?.inboxSeats),
      knowledgeStorageBytes: count(p.limits?.knowledgeStorageBytes),
      maxCallSeconds: count(p.limits?.maxCallSeconds),
      retentionDays: count(p.limits?.retentionDays),
      publishedAgents: count(p.limits?.publishedAgents),
      channelsPerType: count(p.limits?.channelsPerType),
      handoffDestinations: count(p.limits?.handoffDestinations),
      features: Array.isArray(p.features) ? p.features.map(String) : [],
    })),
  };
}

// Plans change rarely; one read serves a runner process for five minutes.
export function catalogReader(url = CATALOG_URL, ttlMs = 5 * 60_000): FetchCatalog {
  let cached: { at: number; catalog: Catalog } | undefined;
  return async () => {
    if (cached && Date.now() - cached.at < ttlMs) return cached.catalog;
    const response = await fetch(url, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(8_000) });
    if (!response.ok) throw new Error(`plan catalog answered ${response.status}`);
    cached = { at: Date.now(), catalog: parseCatalog(await response.json()) };
    return cached.catalog;
  };
}

// The self-serve paid plans an estimate compares, cheapest first.
export const paidPlans = (catalog: Catalog) =>
  catalog.plans.filter((p) => p.selfServe && p.monthlyUsd !== null && p.monthlyUsd > 0 && p.conversationUsd !== null && p.voiceConversationUsd !== null)
    .sort((a, b) => a.monthlyUsd! - b.monthlyUsd!);

export const featureNames: Record<string, string> = {
  caplo_numbers: "Caplo phone numbers",
  own_keys: "Your own AI keys",
  call_recording: "Call recording",
  customer_memory: "Customer memory",
  remove_branding: "No Caplo branding",
  sso_scim: "SSO and SCIM",
  retention_choice: "Choose retention",
  dedicated_runner: "Dedicated tool runner",
};
