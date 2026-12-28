# Usage and charges pages

> Read the Usage and Charges tabs of the Activity page, see what your plan charged by type, agent, channel and model, find what calls cost, and export the data as CSV.

The **Activity** page, under **Usage & billing**, shows what your agents used and what it cost, on two tabs:

* **Usage**: raw quantities from the models and speech services your agents call, with no prices.
* **Charges**: what your plan charged in the dates you choose, by day, with the reason for each charge.

Your plan, balance, payments, receipts and monthly statements are on **Plan & billing**; see [Plans and billing](/billing/). Both pages need a role that can view financial data: Owner, Admin, Billing or Auditor.

Days are in the workspace time zone, set in **Settings** > [**General**](/admin/workspace-settings/#general) and named at the bottom of each tab.

## Usage tab

The **Usage** tab answers “how much did our agents use, and where?”.

**Filters** at the top apply to everything on the tab:

| Filter                    | Options                                                                                                         |
| ------------------------- | --------------------------------------------------------------------------------------------------------------- |
| **Source**                | **Production** (the default), **Live tests**, **Evals**, **Background**, **Authoring** or **All**.              |
| **Keys**                  | **All**, **Caplo-managed** or **Your keys**.                                                                    |
| **Agent** and **Channel** | One agent or channel, or all.                                                                                   |
| **Usage dates**           | **This month** (the default), **Last month**, the last 7, 30 or 90 days, or any range within the last 400 days. |

**Tiles** show the totals for the range: **Language model tokens**, **Speech to text** (audio minutes), **Text to speech** (characters), **Voice minutes**, **Conversations** and **Messages**. **Messages** counts only WhatsApp messages and customer update emails. Voice minutes and conversations are not paid with a provider key, so they show **Not split by key** when you filter by keys.

**Usage by channel** shows how language model tokens or voice minutes split across your channels.

**Language models** charts tokens over time and lists them by **Model**, **Provider**, **Agent**, **Channel** or **Use**, with **Input**, **Cached input**, **Output**, **Audio** (realtime models) and **Requests** columns. **Use** says what the work was for, such as agent replies.

**Voice** charts **Speech to text**, **Text to speech** or **Voice minutes**, grouped the same way. Voice minutes can be grouped by agent or channel only.

Usage on your own keys is included on this tab. Those providers bill you, not Caplo.

If a provider has not reported full usage for some requests yet, a note under the table says how many; their known quantities are included. Quantities update as providers report them, and each request counts once at its latest report.

## Charges tab

The **Charges** tab answers “what did this cost?” on every plan. Filter it by **Charges** (**All**, **Voice**, **Text** or **Language models**), **Agent**, **Channel** and **Billing dates**, which start at **This month**.

| Tile                       | What it shows                                                                                                                     |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **Charged this period**    | Everything charged in the range, tests included. It says whether it was taken from your balance or added to your monthly invoice. |
| **Platform fees**          | The fees for text and voice conversations, with how many of each.                                                                 |
| **AI and speech**          | Models and speech that ran on Caplo’s key, at list price.                                                                         |
| **Assistant**              | The [console assistant](/get-started/console-assistant/)’s model use, at list price.                                              |
| **Outbound calls**         | Fees for robot calls that were answered and for their minutes, where your plan charges such fees.                                 |
| **Customer update emails** | Emails sent by [customer updates](/agents/notifications/), at list price.                                                         |
| **Phone minutes**          | Started minutes on Caplo phone numbers, at the carrier’s cost.                                                                    |
| **Phone numbers**          | The daily fee for Caplo phone numbers you hold.                                                                                   |
| **Tests and evaluations**  | The AI and speech used by live tests and evaluations. They have no platform fee.                                                  |

**Assistant**, **Outbound calls**, **Customer update emails** and **Phone minutes** appear only when the range has some.

Below the tiles:

* **Charges over time** shows daily or weekly charges by type.
* **Calls** splits the range’s calls into inbound and outbound, with their minutes, speech and AI, voice conversation fees, phone minutes and total, per minute and per call. A transfer from an inbound call counts on the inbound row. A note says how many calls ran on your own carrier or on WhatsApp, which bill you for their minutes directly.
* **Charge split** divides the charges by channel, agent or type of charge.
* **Charge breakdown** lists every charge grouped by **Charge**, **Model**, **Provider**, **Agent** or **Channel**, with quantity, rate, amount and share.

Plan fees are not on this tab; they are on **Plan & billing**. A workspace [billed by a price plan](/usage/#workspaces-billed-by-a-price-plan) sees other tiles.

To follow a month as it goes, choose **This month**; to review a finished month, choose **Last month**. The amount actually taken from your balance each UTC day is in **Balance activity** on **Plan & billing**; see [Balance and payments](/billing/balance-and-payments/#balance-activity).

## Export

Both tabs have **Export CSV**, which exports the range you chose:

* **Usage** exports exact quantities per day, service, provider and model, with request counts and any usage Caplo cannot classify yet.
* **Charges** exports every charge per day, with its type, provider, model, agent, channel, quantity, unit and amount in USD.

## Consistent numbers

Each tab reads all its charts and tables from one snapshot, shown at the bottom of the page with its time. Select **Refresh** to load a newer one. Exports use the same snapshot as the page, so a CSV matches what you see.

## Related

* [Usage and charges](/usage/)
* [How your bill works](/billing/how-billing-works/)
* [Spend budgets](/usage/spend-budgets/)
* [Cost reports](/usage/cost-reports/)
