import { unitPrice, type ListRate, type Prices, type SpeechLanguage } from "./prices.ts";

// Typical usage measured on Caplo production. These are the estimator's assumptions about how much an agent uses, not
// prices: AI and speech are priced from Caplo's live list prices. Re-measure when agents' usage changes.
export const measured = "Caplo production from 8 November to 7 December 2026 (932 agent replies, 1,724 model calls, 132 voice minutes)";
// Tokens an agent reply uses across its model calls, by price list meter.
export const replyTokens: Record<string, number> = { input_uncached: 1335, input_cached: 4160, input_cache_write_5m: 4062, output: 220 };
export const callsPerReply = 1.85;
// What one connected voice minute uses, by price list unit, and the agent replies in it.
export const voiceMinute = { units: { second: 57, character: 990 } as Record<string, number>, replies: 3.4 };

export const defaultModel = "claude-haiku-5-5";
export const defaultReplies = 5;
// A call's length when the visitor gives none; an assumption, not a measurement.
export const defaultMinutesPerCall = 3;
// Days a month for daily volumes when the visitor names none.
export const defaultDaysPerMonth = 30;
// One conversation covers up to this many agent replies within 24 hours; a longer thread counts as another conversation.
export const repliesPerConversation = 20;

// The agent replies in a call of `minutes`, at the measured rate.
export const repliesPerCall = (minutes: number) => Math.round(minutes * voiceMinute.replies * 1e6) / 1e6;

// The voice conversations one call of `minutes` counts: its measured replies, up to 20 to a conversation, and at least one.
export function voiceConversationsPerCall(minutes: number): number {
  const replies = repliesPerCall(minutes);
  return replies > 0 ? Math.max(1, Math.ceil(replies / repliesPerConversation)) : 0;
}

export type UnitCosts = {
  model: string;
  replyUsd: number;
  language: SpeechLanguage;
  speechMinuteUsd: number;
  voiceMinuteUsd: number;
};

// A call's input tokens, which select a banded model rate.
const inputTokensPerCall = Object.entries(replyTokens).reduce((sum, [meter, n]) => (meter.startsWith("input_") ? sum + n : sum), 0) / callsPerReply;

function replyUsd(model: string, rates: ListRate[]): number {
  const products = [...new Set(rates.filter((r) => r.model === model).map((r) => r.product))];
  if (products.length !== 1) throw new Error(products.length ? `${model} is priced by several products: ${products.join(", ")}` : `Caplo has no list price for the model "${model}"`);
  return Object.entries(replyTokens).reduce((sum, [meter, tokens]) => {
    const rate = rates.find((r) => r.model === model && r.meter === meter);
    if (!rate) throw new Error(`${model} has no list price for ${meter}`);
    return sum + tokens * unitPrice(rate, { input_tokens: inputTokensPerCall });
  }, 0);
}

function speechUsd(language: SpeechLanguage, rates: ListRate[]): number {
  let usd = 0;
  for (const { rate: sel, modelName } of [language.stt, language.tts]) {
    for (const meter of sel.meters) {
      const rate = rates.find((r) => r.product === sel.product && r.model === sel.model && r.meter === meter);
      if (!rate) throw new Error(`${modelName} has no list price for ${meter}`);
      const perMinute = voiceMinute.units[rate.unit];
      if (perMinute === undefined) throw new Error(`${modelName} is priced per ${rate.unit}, which the estimate does not measure`);
      usd += perMinute * unitPrice(rate);
    }
  }
  return usd;
}

// The call language's speech, as a BCP 47 tag such as en or ur-PK.
export async function speechLanguage(prices: Prices, callLanguage: string): Promise<SpeechLanguage> {
  const languages = await prices.languages();
  const language = languages.get(callLanguage.toLowerCase().split("-")[0]);
  if (!language) throw new Error(`Caplo calls are not offered in "${callLanguage}". Call languages: ${[...languages.values()].map((l) => `${l.name} (${l.code})`).join(", ")}.`);
  return language;
}

// What a reply and a voice minute cost at Caplo's current list prices, with the usage measured above.
export async function unitCosts(prices: Prices, model: string, callLanguage: string): Promise<UnitCosts> {
  const language = await speechLanguage(prices, callLanguage);
  const rates = await prices.rates([model, language.stt.rate.model, language.tts.rate.model]);
  const reply = replyUsd(model, rates);
  const speech = speechUsd(language, rates);
  return { model, replyUsd: reply, language, speechMinuteUsd: speech, voiceMinuteUsd: speech + voiceMinute.replies * reply };
}
