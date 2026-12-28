# Cost reports

> Know which cost figure in the console answers which question, why two of them can differ, and how costs on Caplo's key and on your own keys are separated.

The console shows cost in several places. These are real charges, not estimates. They differ in what they include and which days they cover.

| Figure                              | Where                                                                             | What it includes                                                                                                                                                                                   |
| ----------------------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Charged this period**             | **Usage & billing** > **Activity** > **Charges**                                  | Everything charged in the dates and filters you choose, tests included. This is the figure to start from. See [Charges tab](/usage/usage-and-statements/#charges-tab).                             |
| **Charged**                         | **Overview**, on **Operational outcomes**, and **Analytics**, on the **Cost** tab | The same total as **Charges**, for the dates and filters of that page.                                                                                                                             |
| **Cost per conversation**           | **Analytics**, on the **Summary** and **Cost** tabs                               | The platform fees, AI and speech of production conversations, divided by how many were charged. It leaves out tests, evaluations, phone numbers, phone minutes and robot calls.                    |
| **Conversation charges**            | **Usage & billing** > **Spend controls**                                          | This UTC month’s charges that budgets watch, without tests and evaluations. See [Spend budgets](/usage/spend-budgets/).                                                                            |
| **Balance activity** and statements | **Usage & billing** > **Plan & billing**                                          | What was taken from your balance each UTC day, together with plan fees and the funds you added. See [Balance and payments](/billing/balance-and-payments/#balance-activity).                       |
| **Spent**                           | A campaign’s page                                                                 | What that campaign’s conversations have cost so far, with what is billed to your own accounts, such as Meta’s fees. See [What a campaign costs](/campaigns/run-a-campaign/#what-a-campaign-costs). |

**Conversations** shows no cost for a single conversation. To see what an agent or a channel cost, open **Activity** > **Charges** and filter by **Agent** or **Channel**, or group **Charge breakdown** by them.

Prices before you start are a different thing. A campaign’s **Estimated cost** and the call cost shown in an agent’s settings say what something is likely to cost at today’s prices.

## Costs on Caplo’s key and on your own keys

* **On Caplo’s key**, Caplo charges the provider’s list price. It is in **AI and speech** on the **Charges** tab. Group **Charge breakdown** by **Model** or **Provider** to see where it comes from.
* **On your key**, your provider bills you and Caplo charges nothing for the models or speech. Only the platform fees for those conversations are on the **Charges** tab. Your provider’s invoice is the source of truth for the rest.

To compare how much runs on each, open the **Usage** tab and set **Keys** to **Caplo-managed** or **Your keys**. Quantities come from what each provider reports, so you can check your own keys against the provider’s usage dashboard.

## When a figure is still incomplete

Caplo counts cost from what each provider reports for each request. A report can come late or lack a part:

* On the **Usage** tab, a note says how many requests have partial or missing usage from the provider. Their known quantities are included, so totals can rise as reports arrive.
* A charge appears once the provider has reported it, usually within a minute of the call.

Select **Refresh** later for updated numbers.

## Why two figures differ

* **Different days.** **Activity**, **Overview** and **Analytics** count days in the workspace time zone. Budgets, statements and **Balance activity** use UTC.
* **Tests.** **Charged** and **Charged this period** include live tests and evaluations. **Cost per conversation** and **Conversation charges** do not.
* **Plan fees.** They are in **Balance activity** and statements, never in **Charges**.
* **Filters.** An agent or channel filter leaves out charges that belong to no agent or channel.

## Related

* [How your bill works](/billing/how-billing-works/)
* [Usage and charges pages](/usage/usage-and-statements/)
* [Spend budgets](/usage/spend-budgets/)
* [Bring your own key](/providers/bring-your-own-key/)
