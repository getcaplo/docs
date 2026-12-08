// Caplo's public list prices and each call language's default speech, the sources the console, website and docs read. Every
// AI and speech amount the Guide quotes is priced from here at call time.
export const LIST_PRICES_URL = "https://api.caplo.si/v1/identity/list-prices";
export const SPEECH_LANGUAGES_URL = "https://api.caplo.si/v1/agents/speech-languages";

export type Band = { above: number | null; upTo: number | null; unitPrice: number };
export type ListRate = { product: string; model: string; meter: string; unit: string; unitPrice: number; unitSize: number; nativeQuantity: string | null; bands: Band[] };
export type RateSelector = { product: string; model: string; meters: string[] };
type Choice = { provider: string; providerName: string; model: string; modelName: string; rate: RateSelector };
export type SpeechLanguage = { code: string; name: string; stt: Choice; tts: Choice & { voice: string; voiceName: string } };

const decimal = (value: unknown, what: string): number => {
  const n = Number(value);
  if (typeof value !== "string" || !Number.isFinite(n)) throw new Error(`${what} ${JSON.stringify(value)} is not a decimal string`);
  return n;
};
const text = (value: unknown, what: string): string => {
  if (typeof value !== "string" || !value) throw new Error(`${what} is missing`);
  return value;
};

export function parseListPrices(body: unknown): ListRate[] {
  const items = (body as { items?: unknown })?.items;
  if (!Array.isArray(items)) throw new Error("list prices have no items");
  return items.map((r: any): ListRate => ({
    product: text(r.product, "rate product"),
    model: text(r.model, "rate model"),
    meter: text(r.meter, "rate meter"),
    unit: text(r.unit, "rate unit"),
    unitPrice: decimal(r.unitPrice, "unit price"),
    unitSize: decimal(r.unitSize, "unit size"),
    nativeQuantity: r.banded ? text(r.nativeQuantity, "banded rate native quantity") : null,
    bands: r.banded
      ? r.quantityBands.map((b: any) => ({
          above: b.above === undefined ? null : decimal(b.above, "band start"),
          upTo: b.upTo === undefined ? null : decimal(b.upTo, "band end"),
          unitPrice: decimal(b.unitPrice, "band price"),
        }))
      : [],
  }));
}

const selector = (r: any): RateSelector => ({
  product: text(r?.product, "speech rate product"),
  model: text(r?.model, "speech rate model"),
  meters: Array.isArray(r?.meters) && r.meters.length ? r.meters.map((m: unknown) => text(m, "speech rate meter")) : (() => { throw new Error("speech rate has no meters"); })(),
});
const choice = (c: any): Choice => ({
  provider: text(c?.provider, "speech provider"),
  providerName: text(c?.providerName, "speech provider name"),
  model: text(c?.model, "speech model"),
  modelName: text(c?.modelName, "speech model name"),
  rate: selector(c?.rate),
});

export function parseSpeechLanguages(body: unknown): Map<string, SpeechLanguage> {
  const languages = (body as { languages?: unknown })?.languages;
  if (!languages || typeof languages !== "object" || !Object.keys(languages).length) throw new Error("speech languages are missing");
  return new Map(Object.entries(languages as Record<string, any>).map(([code, l]) => [code, {
    code,
    name: text(l.name, "language name"),
    stt: choice(l.stt),
    tts: { ...choice(l.tts), voice: text(l.tts?.voice, "voice"), voiceName: text(l.tts?.voiceName, "voice name") },
  }]));
}

export type Prices = {
  rates(models: string[]): Promise<ListRate[]>;
  languages(): Promise<Map<string, SpeechLanguage>>;
};

async function read(url: string): Promise<unknown> {
  const response = await fetch(url, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(8_000) });
  if (!response.ok) throw new Error(`${new URL(url).pathname} answered ${response.status}`);
  return response.json();
}

// Prices change rarely; one read serves a runner process for five minutes.
export function priceReader(ttlMs = 5 * 60_000, pricesUrl = LIST_PRICES_URL, languagesUrl = SPEECH_LANGUAGES_URL): Prices {
  const cache = new Map<string, { at: number; value: Promise<any> }>();
  const cached = <T>(key: string, load: () => Promise<T>): Promise<T> => {
    const hit = cache.get(key);
    if (hit && Date.now() - hit.at < ttlMs) return hit.value;
    const value = load();
    cache.set(key, { at: Date.now(), value });
    value.catch(() => cache.delete(key));
    return value;
  };
  return {
    rates: (models) => {
      const wanted = [...new Set(models)].sort();
      const url = `${pricesUrl}?${wanted.map((m) => `model=${encodeURIComponent(m)}`).join("&")}`;
      return cached(url, async () => parseListPrices(await read(url)));
    },
    languages: () => cached(languagesUrl, async () => parseSpeechLanguages(await read(languagesUrl))),
  };
}

// The price of one unit of a rate on a call whose native quantities are `native`: a banded rate takes the band holding
// the call's native quantity for the whole meter, as rating does.
export function unitPrice(rate: ListRate, native: Record<string, number> = {}): number {
  if (!rate.bands.length) return rate.unitPrice / rate.unitSize;
  const quantity = native[rate.nativeQuantity!];
  if (quantity === undefined) throw new Error(`${rate.model} ${rate.meter} is priced by ${rate.nativeQuantity}, which the estimate does not know`);
  const band = rate.bands.find((b) => (b.above === null || quantity > b.above) && (b.upTo === null || quantity <= b.upTo));
  if (!band) throw new Error(`${rate.model} ${rate.meter} has no band for ${quantity} ${rate.nativeQuantity}`);
  return band.unitPrice / rate.unitSize;
}
