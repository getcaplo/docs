import type { Plan } from "./catalog.ts";
import { repliesPerConversation, voiceConversationsPerCall, type UnitCosts } from "./costs.ts";

export type Usage = {
  conversations: number;
  replies: number;
  voiceMinutes: number;
  minutesPerCall: number;
  phoneNumbers: number;
  callsAtOnce: number;
  // The workspace's own AI and speech keys: its providers bill it directly.
  ownKeys: boolean;
  model: string;
  callLanguage: string;
  yearly: boolean;
};

export type Line = { item: string; quantity: string; rate: string; amount: number };

export type PlanEstimate = {
  plan: Plan;
  planFee: number;
  extraCalls: number;
  // Why the plan cannot take this usage, such as more calls at once than it allows; absent when it can.
  unfit?: string;
  platformFees: number;
  ai: number;
  numbers: number;
  credit: number;
  total: number;
  lines: Line[];
};

const cents = (n: number) => Math.round(n * 100) / 100;

// Dollars with cents; amounts under ten cents keep up to four decimals so per-unit rates stay exact. `digits` fixes
// the decimals instead, such as 0 for whole-dollar plan fees.
export const usd = (n: number, digits?: number) => {
  const max = digits ?? (Math.abs(n) < 0.1 && n !== 0 ? 4 : 2);
  return `${n < 0 ? "−" : ""}$${Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: Math.min(digits ?? 2, max), maximumFractionDigits: max })}`;
};
// A per-unit rate with every decimal it has, up to six, so rate × quantity gives the line's amount.
const rate = (n: number) => `${n < 0 ? "−" : ""}$${Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 6 })}`;
const qty = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 1 });

// The calls `usage` makes of its voice minutes, and the voice conversations they count.
export function voiceCalls(usage: Usage): { calls: number; conversations: number } {
  const calls = usage.voiceMinutes ? Math.ceil(usage.voiceMinutes / usage.minutesPerCall) : 0;
  return { calls, conversations: calls * voiceConversationsPerCall(usage.minutesPerCall) };
}

// One month on a self-serve plan, the way Caplo bills it: the plan fee (a twelfth of the yearly fee when paid yearly)
// with any extra phone calls at once, platform fees per text and voice conversation, AI and speech at list price
// (`costs` is null with own keys, so none), Caplo numbers beyond those included, and the plan's monthly usage credit,
// which pays balance charges but never fees.
export function estimate(plan: Plan, usage: Usage, costs: UnitCosts | null): PlanEstimate {
  const conversationUnits = usage.conversations * Math.ceil(usage.replies / repliesPerConversation);
  const conversationFees = conversationUnits * plan.conversationUsd!;
  const voice = voiceCalls(usage);
  const voiceFees = voice.conversations * plan.voiceConversationUsd!;
  const textAi = costs ? usage.conversations * usage.replies * costs.replyUsd : 0;
  const voiceAi = costs ? usage.voiceMinutes * costs.voiceMinuteUsd : 0;
  const chargedNumbers = Math.max(0, usage.phoneNumbers - plan.includedPhoneNumbers);
  const numbers = chargedNumbers * (plan.numberMonthlyUsd ?? 0);
  const balanceCharges = conversationFees + voiceFees + textAi + voiceAi + numbers;
  const credit = Math.min(plan.includedUsd ?? 0, balanceCharges);
  // A yearly plan's fee, paid once a year, as its share of one month.
  const planFee = usage.yearly && plan.yearlyUsd ? cents(plan.yearlyUsd / 12) : plan.monthlyUsd!;
  const allowed = plan.concurrentPhoneCalls;
  const extra = allowed === null ? 0 : Math.max(0, usage.callsAtOnce - allowed);
  const unfit = extra && !plan.extraCallMonthlyUsd ? `${plan.name} takes up to ${allowed} phone call${allowed === 1 ? "" : "s"} at once` : undefined;
  const extraCalls = unfit ? 0 : extra * (plan.extraCallMonthlyUsd ?? 0);

  const lines: Line[] = [
    usage.yearly && plan.yearlyUsd
      ? { item: `${plan.name} plan fee, paid yearly`, quantity: "1 month of a year", rate: `${usd(plan.yearlyUsd, 0)} a year`, amount: planFee }
      : { item: `${plan.name} plan fee`, quantity: "1 month", rate: usd(planFee), amount: planFee },
  ];
  if (extraCalls) lines.push({ item: `Extra phone calls at once (the plan includes ${allowed})`, quantity: `${extra}`, rate: usd(plan.extraCallMonthlyUsd!), amount: cents(extraCalls) });
  if (conversationUnits) lines.push({ item: "Platform fee, text conversations", quantity: qty(conversationUnits), rate: rate(plan.conversationUsd!), amount: cents(conversationFees) });
  if (voice.conversations) lines.push({ item: "Platform fee, voice conversations", quantity: qty(voice.conversations), rate: rate(plan.voiceConversationUsd!), amount: cents(voiceFees) });
  if (costs && textAi) lines.push({ item: `AI replies, ${costs.model}`, quantity: qty(usage.conversations * usage.replies), rate: rate(costs.replyUsd), amount: cents(textAi) });
  if (costs && voiceAi) lines.push({ item: `AI and speech, ${costs.language.name} voice minutes`, quantity: qty(usage.voiceMinutes), rate: rate(costs.voiceMinuteUsd), amount: cents(voiceAi) });
  if (usage.phoneNumbers) lines.push({ item: "Caplo phone numbers", quantity: plan.includedPhoneNumbers ? `${usage.phoneNumbers} (the plan includes ${plan.includedPhoneNumbers})` : `${usage.phoneNumbers}`, rate: usd(plan.numberMonthlyUsd ?? 0), amount: cents(numbers) });
  if (credit) lines.push({ item: `Usage credit used (of ${usd(plan.includedUsd ?? 0, 0)} included)`, quantity: "1 month", rate: "", amount: -cents(credit) });

  return {
    plan,
    planFee,
    extraCalls: cents(extraCalls),
    unfit,
    platformFees: cents(conversationFees + voiceFees),
    ai: cents(textAi + voiceAi),
    numbers: cents(numbers),
    credit: cents(credit),
    total: cents(planFee + extraCalls + balanceCharges - credit),
    lines,
  };
}

// The monthly text conversations above which `upper` costs less than `lower` for the rest of this usage (its voice
// calls and phone numbers), once both plans' usage credit is used up; null when `upper` never catches up or is
// never dearer.
export function breakEven(lower: PlanEstimate, upper: PlanEstimate, usage: Usage): number | null {
  const saving = Math.ceil(usage.replies / repliesPerConversation) * (lower.plan.conversationUsd! - upper.plan.conversationUsd!);
  const voice = voiceCalls(usage).conversations;
  const fixed = ({ plan: p, planFee, extraCalls }: PlanEstimate) =>
    planFee + extraCalls - (p.includedUsd ?? 0) + voice * p.voiceConversationUsd! + Math.max(0, usage.phoneNumbers - p.includedPhoneNumbers) * (p.numberMonthlyUsd ?? 0);
  const gap = fixed(upper) - fixed(lower);
  return saving > 0 && gap > 0 ? Math.ceil(gap / saving) : null;
}
