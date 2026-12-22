# How your bill works

> What Caplo charges on a plan, from the plan fee and platform fees to AI and speech at cost, what is free, and what other providers bill you directly.

On a Free trial, Standard, Pro or Business plan, everything Caplo charges comes out of one prepaid balance. Enterprise works the same way, except that usage is invoiced monthly instead; see [Enterprise invoices](/billing/receipts-and-invoices/#enterprise-invoices).

A bill has these parts:

| Part              | What it is                                                                                                                   | Paid from                                                                                             |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| **Plan fee**      | The monthly or yearly price of Standard, Pro or Business, plus any extra phone or campaign calls at once on Pro or Business. | Your saved card; without one, or if it is declined, funds you added. Never from trial or plan credit. |
| **Platform fees** | Caplo’s fee for each production conversation, at the plan’s text or voice rate.                                              | Your balance, in [spending order](/billing/balance-and-payments/#spending-order).                     |
| **AI and speech** | The models, speech to text and text to speech your agents used on Caplo’s accounts, at each provider’s list price.           | Your balance.                                                                                         |
| **Assistant**     | The models the [console assistant](/get-started/console-assistant/#what-it-costs) used for you, at Anthropic’s list price.   | Your balance.                                                                                         |

Caplo phone numbers add a monthly fee per number, also charged to your balance; see [Phone numbers](#phone-numbers).

## Platform fees

**Conversations.** A conversation is one customer’s thread on one channel, such as website chat, WhatsApp, Messenger, Instagram or a voice call by phone, on WhatsApp or in the website widget. It covers up to 20 agent replies within 24 hours of its first reply. A thread that goes on longer, or past 24 hours, counts as another conversation. The fee is charged when the agent’s first reply of each conversation is sent. Only completed replies count: a reply the customer interrupts, or one that fails, is not counted.

**Text and voice conversations.** A conversation in which the agent answered at least one reply by voice is a voice conversation, charged at the plan’s voice rate. Every other conversation is a text conversation, charged at the text rate. If a conversation already charged as text gets a spoken reply, only the difference between the two rates is added. Call time itself carries no platform fee: a call, including a WhatsApp call, counts as one voice conversation, and one more for each further 20 agent replies in it. A WhatsApp call in the middle of a chat continues that conversation, so only the difference to the voice rate is added.

|                        | Free trial | Standard | Pro    | Business |
| ---------------------- | ---------- | -------- | ------ | -------- |
| Per text conversation  | $0.006     | $0.006   | $0.004 | $0.004   |
| Per voice conversation | $0.007     | $0.007   | $0.006 | $0.005   |

Platform fees apply to every production conversation, whoever’s keys paid for the models.

## AI and speech

Language model tokens, speech recognition and spoken characters are charged at the provider’s published list price, with no markup, when the provider is set to **Caplo Managed**. When a provider is set to **Your key**, its calls run on your provider account: that provider bills you, and Caplo charges nothing for them. Your own keys need Standard or higher; see [Bring your own key](/providers/bring-your-own-key/).

A cost is charged once the provider has reported it, usually within a minute of the call.

## What is free

* **Building agents.** Editing and publishing cost nothing. The [console assistant](/get-started/console-assistant/#what-it-costs)’s model use is charged like AI and speech.
* **Live tests and evaluations** pay only for the AI and speech they use. They have no platform fee, and they stop while the balance is used up.

## Phone numbers

* **Your own Twilio or Telnyx number:** Twilio or Telnyx bills you for the number and its calls. Caplo charges the voice conversations and any Caplo-managed speech and AI.
* **Caplo phone number:** a monthly price for each number on Standard, Pro and Business, as in [Compare plans](/billing/#compare-plans), charged to your balance for each day the workspace holds it. Pro and Business include some numbers at no charge; numbers beyond them are charged. You buy one in the console when you create a phone channel, and release it when you no longer need it. The Free trial can’t buy one. Incoming calls on it have no network charge, only the same platform fee as any other call. It can also place [robot calls](/automations/robot-calls/) once Caplo allows the number.
* **Extra phone calls at once** on Pro and Business each add a monthly price to the plan fee, as in [Compare plans](/billing/#compare-plans). Adding them starts a new period that day, less the unused part of the current fee.
* **Extra campaign calls at once** on Pro and Business work the same way, at the monthly price in [Compare plans](/billing/#compare-plans). See [Change or cancel your plan](/billing/change-or-cancel/#add-phone-calls-at-once).
* **Campaign calls:** a call a [phone call campaign](/campaigns/run-a-campaign/#what-a-campaign-costs) places is charged like any other call: a voice conversation once the agent replies, plus the AI and speech it uses, including telling a person from an answering machine, at list price for providers set to **Caplo Managed**. Caplo charges no fee per call minute or per try. A greeting left on voicemail is free, as the agent never replies, though it uses one of the person’s tries. Your Twilio or Telnyx account bills you for the calls.

## WhatsApp charges

Meta bills WhatsApp messages to your own WhatsApp Business account, not to Caplo, and Caplo adds no markup.

* **Templates**, which your agents, team or [campaigns](/campaigns/run-a-campaign/) send, are priced by Meta per delivered message, by the template’s category and the customer’s country, including utility templates sent while the customer service window is open.
* **Replies**, messages that are not templates, are charged per delivered message. Under Meta’s current pricing, each business phone number’s first 1,000 replies a month are free.

Meta sets these rates and free allowances and can change them; see Meta’s [WhatsApp pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) for its current policy.

Caplo shows Meta’s rates for Pakistan when you compare plans in the console, and the rate for each country in a [campaign’s estimate](/campaigns/run-a-campaign/#what-a-campaign-costs), from Caplo’s copy of Meta’s published rate card. The conversation itself carries the usual platform fee.

## Where to see it

What was charged each day is in **Balance activity** on **Plan & billing**, and each month’s total in its [statement](/billing/receipts-and-invoices/). The [Usage](/usage/usage-and-statements/) page shows the quantities behind it, by source, agent, channel and model, including live tests and evaluations.

## An example month

A workspace on Standard, paying monthly, with 1,000 chat conversations of five agent replies each and 50 English calls of four minutes each, all on Caplo-managed models. AI and speech are at today’s list prices, with the usage typical of agents on Caplo:

| Line                                                   | Amount     |
| ------------------------------------------------------ | ---------- |
| Standard plan fee                                      | $35.00     |
| Platform fee, text conversations: 1,000 at $0.006      | $6.00      |
| Platform fee, voice conversations: 50 at $0.007        | $0.35      |
| AI replies, claude-haiku-5-5: 5,000 at $0.000793       | $3.96      |
| AI and speech, English voice minutes: 200 at $0.036956 | $7.39      |
| Usage credit used (of $5 included)                     | −$5.00     |
| **Total for the month**                                | **$47.71** |

The AI and speech lines depend on the models, voices and instructions your agents use; larger models cost more per reply. The plan fee is paid from funds you added; the usage is charged to your balance, which spends the plan credit first.

## Taxes and currency

All prices and balances are in US dollars. Receipts and invoices show any sales tax separately, at the rate in effect when they were issued.

## Related

* [Plans](/billing/)
* [Balance and payments](/billing/balance-and-payments/)
* [Spend budgets](/usage/spend-budgets/)
* [Cost reports](/usage/cost-reports/)
