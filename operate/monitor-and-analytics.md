# Monitor agents and read analytics

> See how production conversations turn out, trace what an agent did on each turn, investigate a bad answer, and tell live figures from preview content.

Caplo records what your agents do on every turn: which models and tools they called, how long each step took, what failed and what it cost. The console shows this in three places:

| Where                                  | What it shows                                                                                        | Data           |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------- | -------------- |
| **Overview**, **Operational outcomes** | Outcome rates, helpful feedback, first response time and estimated cost for production conversations | Live           |
| **Conversations**                      | Each production conversation with its transcript, tool calls and turn activity                       | Live           |
| **Monitor**, beside a live test        | Every step of a test chat as it happens, as a timeline, waterfall or event log                       | Your test only |

Reading outcomes and conversations needs a role that can read conversations: Owner, Admin, Builder, Supervisor, Auditor or Viewer. For money spent, use [Usage and billing](/usage/) instead; the cost figures here are estimates.

## Operational outcomes

Open **Overview**. The **Operational outcomes** card covers production conversations started in the selected range, by their current status. Filter it by **Agent**, **Channel** and **Date range**; days follow the workspace time zone set in [General settings](/admin/workspace-settings/).

![The Operational outcomes card on the Overview page](/_astro/operational-outcomes.BdA274zq_z3eLt.webp)

| Figure               | Meaning                                                                                                                                                                                                                                                                                      |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Resolved**         | Completed conversations as a share of the closed ones.                                                                                                                                                                                                                                       |
| **Transferred**      | Conversations handed to a person, as a share of all.                                                                                                                                                                                                                                         |
| **Failed**           | Conversations whose last turn failed, as a share of all.                                                                                                                                                                                                                                     |
| **Helpful feedback** | The share of rated replies that customers found helpful, from the thumbs in website chat and reactions on WhatsApp, Messenger and Instagram. It counts each reply’s current rating, as **Analytics** does. See [Offer suggested replies and collect ratings](/agents/replies-and-feedback/). |
| **First response**   | The median time to the first reply, with the 95th percentile. It includes time waiting in the queue and the whole first turn.                                                                                                                                                                |
| **Estimated cost**   | The estimated model cost of the agents’ turns in the range. It is not split by channel, so it shows a dash while a channel is selected.                                                                                                                                                      |

**Review poor outcomes** links to the latest failed conversations, with the agent, channel and error code of each. **Needs attention** on the same page also counts failed conversations in the range and links to them.

The **Conversations** page adds live counts at the top: conversations in the range, **Live now**, **Needs attention** and the median **First response**. See [Work in the Conversations inbox](/operate/conversations-inbox/).

## Website widget funnel

On **Analytics**, the **Website widget** card follows page views of your site that loaded the website widget: how many opened the chat, started a conversation and engaged, meaning the visitor sent a message. It shows each rate against the previous period, the rates by day, and a table by **Installation**, **Page**, **Device** or **Country**. Filter it by **Agent**, **Channel** and **Date range** like the rest of the page.

| Figure                        | Meaning                                                                                                                                                         |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Page views**                | Page loads that loaded the widget. A page that continues a conversation already open in its browser tab is listed apart and not counted, and bots are left out. |
| **Opened**                    | Page views where the chat was opened, by the visitor, by your page through the widget API, or by auto-open. Each page view counts at most once.                 |
| **Started**                   | Website conversations started. Opening the chat is what starts a conversation, so this is close to **Opened**.                                                  |
| **Opened, then didn’t start** | Opens that started no conversation because the start failed: the widget didn’t load or the start was refused. It does not mean visitors chose not to chat.      |
| **Engaged**                   | Started conversations in which the visitor sent a message.                                                                                                      |

**Returning visitors** shows how many started conversations came from returning visitors, and how many of those engaged. See [Visitors](#visitors).

Pages are shown without their query. On a single-page site, a page view counts at the page the widget first loaded on. When auto-open is on, the card says for how many page views, since those opens include automatic ones. Conversations are compared only from the first page view the widget reported.

Page views are counted on a best-effort basis: a few may be lost when the service is busy, which makes the open rate read slightly high. Caplo is alerted when that happens.

## Visitors

**Visitors** counts website conversations by whether Caplo recognised the visitor. A visitor is recognised when they consented to analytics and the channel [recognises returning visitors](/channels/website-widget/settings/#recognise-returning-visitors), or when they signed in.

| Figure           | Meaning                                                                                                                                |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Recognised**   | Conversations whose visitor Caplo recognised.                                                                                          |
| **Returning**    | Recognised conversations whose visitor had an earlier conversation with your workspace, on any channel, still within its retention.    |
| **New**          | Recognised conversations that are not returning.                                                                                       |
| **Unrecognised** | Conversations without a visitor key: no consent, recognition off or an older widget.                                                   |
| **Visitors**     | Distinct recognised visitors. **Conversations per visitor** shows how many had 1, 2, 3 to 5, or 6 or more conversations in the period. |

The card counts from your first website conversation that carried a visitor key, and says from which date. Signing in, `forgetVisitor()` or erasing that conversation never moves this date. Until a visitor key is first used, the card shows no counts. A visitor whose key expired, who cleared their browser or who used another device counts as new again; a visitor who signs in is counted under their sign-in, separately from their earlier anonymous conversations. The visitor type control above **Countries** limits the location, device, arrival and page cards to new, returning or unrecognised website visitors, and **Conversation volume** can be grouped by **Visitor type**. **Customers** counts only customers identified by a sign-in, phone number or messaging account, never visitor keys. In the [inbox](/operate/conversations-inbox/#read-a-conversation), a returning visitor’s conversation shows how many earlier conversations they had, without linking to them.

## What is live and what is preview

Only some of the **Overview** page reads live traffic:

* Live: the **Conversations** tile, **Operational outcomes**, **Review poor outcomes** and the failed conversations under **Needs attention**.
* Built from your configuration, not from traffic: the **Agents** and **Channels** tiles, the **Preview setup checklist** and **Channel readiness**. Badges such as **Sample connection state**, **Provider unverified** and **Live health unavailable** mark figures that do not come from live provider or health checks.

**Estimated cost** figures, on **Overview** and on each conversation, come from Caplo’s rate card for model calls. They can be marked partial when a model has no price, and they are not what you are charged. What you are charged is on **Plan & billing**; see [How your bill works](/billing/how-billing-works/).

Outcomes and conversation lists are built from trace data, so they reach back only as far as the workspace’s **Trace retention**. See [Data and privacy](/operate/data-and-privacy/).

## Trace a test chat with Monitor

In the agent builder, open **Live test** and select **Expand** to see the chat and **Monitor** side by side. Monitor shows each turn of the test as it runs, with its latency, model calls and tokens.

| View          | Shows                                                                                                                                                    |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Timeline**  | Each turn’s steps in order: model calls, routing, tools, confirmations, sub-agents, knowledge searches and policy checks. Select a step for its details. |
| **Waterfall** | Each finished turn as nested timed spans, to see where the time went.                                                                                    |
| **Log**       | The raw execution events.                                                                                                                                |

Filter by agent, by step type, or with **Errors only**. A step’s details include, depending on its kind:

* For a model call: the model, provider, which key paid for it, tokens in and out, and the stop reason.
* For a tool: the package and version, whether it reads or changes data, the attempt, queue and run time, cold start and confirmation.
* For a sub-agent, a knowledge search or a policy check: its result, the sources and chunks found, or the limit used.
* For a failure: the error code, the failing component and whether it can be retried.

**Copy trace ID** and **Copy step ID** give identifiers to quote to [support](/resources/support/). **Export** downloads the test’s events as JSON. See [Test an agent](/agents/testing/).

## Investigate a bad answer

1. **Find the conversation.** Start from **Review poor outcomes**, a customer’s rating, a conversation ID a customer gave you, or the **Conversations** filters: **Agent** and **Version**, **Has errors**, or **Status** **Failed**.
2. **Read the transcript.** Note the exact customer message that went wrong and the release in the header.
3. **Open the tool calls.** Under the agent’s reply, select **Show tool calls**. Check each call’s outcome and reason, the arguments the agent sent, and **Result the model read**. A wrong answer often comes from a tool that failed, returned the wrong data, or was never called.
4. **Check the turn.** The **Activity** tab shows the turn’s status, latency, sub-agent calls, knowledge searches and any error code with its meaning.
5. **Reproduce it.** In **Live test**, choose the **Published** release the customer used, send the same message, and follow it in **Monitor**. Tool packages have their own invocation logs; see [Versions and logs](/tools/versions-and-logs/).
6. **Fix it and keep it fixed.** Change the instructions, knowledge or tool, add the conversation as an [eval case](/agents/evals/), then [publish](/agents/publishing/) and deploy the new release.

Note

Tool call details are visible to Owners, Admins and Supervisors. Builders, Auditors and Viewers see that a turn called tools, but not the arguments or results.

## Related

* [Work in the Conversations inbox](/operate/conversations-inbox/)
* [Usage and charges pages](/usage/usage-and-statements/)
* [Write and run evals](/agents/evals/)
