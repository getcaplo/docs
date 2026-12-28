# Monitor agents and read analytics

> See what needs attention on Overview, read each tab of Analytics, trace what an agent did on each turn, and investigate a bad answer.

Caplo records what your agents do on every turn: which models and tools they called, how long each step took and what failed. The console shows this in four places:

| Where                                            | What it shows                                                                                   | Data           |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------- | -------------- |
| **Overview**                                     | Setup progress, what needs attention, and how conversations turned out                          | Live           |
| **Analytics**                                    | Trends: volume, visitors, the website widget, quality and cost, compared with the period before | Live           |
| **Conversations**                                | Each production conversation with its transcript, tool calls and turn activity                  | Live           |
| **Monitor**, in the **Try it** panel of an agent | Every step of a test chat as it happens, as a timeline, waterfall or event log                  | Your test only |

Reading outcomes, analytics and conversations needs a role that can read conversations: Owner, Admin, Builder, Supervisor, Auditor or Viewer. Figures about money also need a role that can see charges: Owner, Admin, Billing or Auditor.

## Overview

**Overview** is the first page in the sidebar. From top to bottom it shows:

* **Setup checklist**: the button at the top right, which reads “Finish setting up” until every step is done. Select it to see the steps left, such as publishing an agent or adding an entry point.
* **Agents**, **Channels** and **Conversations**: how many you have. Select one to open its page.
* **Needs attention**: what to look at now, such as a channel whose account needs you to sign in again, an agent that uses a tool that is not ready, or conversations that failed. Each line opens the place to fix it. With nothing to do it says “All good. Nothing needs your attention.”
* **Operational outcomes**: how production conversations turned out. See below.
* **Channel readiness**: the version and setup checks of each channel, with the most open checks first. Select a channel to review them.

### Operational outcomes

The **Operational outcomes** card covers production conversations started in the selected range, by their current status. Filter it by **Agent**, **Channel** and date range; it starts at **This month**. Days follow the workspace time zone set in [General settings](/admin/workspace-settings/#general).

| Figure                 | Meaning                                                                                                                                                                                                                                                                                      |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Resolved**           | Finished, by the agent or a person, as a share of all conversations. It also says how many are still open.                                                                                                                                                                                   |
| **Handed to a person** | With a person or waiting for one now, as a share of all.                                                                                                                                                                                                                                     |
| **Failed**             | The last reply or handoff failed, as a share of all.                                                                                                                                                                                                                                         |
| **Helpful feedback**   | The share of rated replies that customers found helpful, from the thumbs in website chat and reactions on WhatsApp, Messenger and Instagram. It counts each reply’s current rating, as **Analytics** does. See [Offer suggested replies and collect ratings](/agents/replies-and-feedback/). |
| **First response**     | The median time to the first reply, and the time within which 95% of first replies came.                                                                                                                                                                                                     |
| **Charged**            | What Caplo charged for the range and filters, tests included. It is the same total as **Activity** > **Charges**. See [Usage and charges pages](/usage/usage-and-statements/#charges-tab).                                                                                                   |

**Recent failed conversations** lists the latest failures with the agent, the channel and the reason, one line for each reason. Select a line to open the conversation, or the list of them when several failed the same way.

## Analytics

**Analytics** covers production conversations. Live tests, evaluations and conversations from visitors identified as bots are left out. Filter every tab by **Agent**, **Channel** and dates, within the last 400 days. Days and hours are in the workspace time zone, and changes compare with the period of the same length before.

| Tab                     | What it answers                                                                                                                                                                                                                                                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Summary**             | How much, and how well? Conversations, **Resolved by agents**, **Handed to a person**, **Helpful replies**, **First response**, **Failed**, **Voice minutes** and **Cost per conversation**; **Conversation volume** over time; **Outcomes**; **Right now**, which covers the last 60 minutes; and a table of your **Agents**. |
| **Channels & visitors** | Where do customers come from, and when? **Channel types**, **Channels**, **Languages**, **Busiest times**, **Customers**, [**Website visitors**](#visitors), **Countries**, **Regions**, devices and browsers, **How visitors arrived**, **Referring sites**, **Campaigns** and the pages they came in on.                     |
| **Website widget**      | How many page views turn into conversations? See [Website widget funnel](#website-widget-funnel).                                                                                                                                                                                                                              |
| **Quality**             | Do agents answer well and fast? **Customer satisfaction**, **Response time**, **Human handoffs**, **Voice calls**, **Tools**, **Actions and forms**, **Top errors** and **Conversation length**.                                                                                                                               |
| **Cost**                | What does it cost? **AI usage** with what was charged, the **Cost per conversation**, model calls and tokens, and **Models** with the tokens of each.                                                                                                                                                                          |

**Resolved by agents** counts only conversations that finished without anyone asking for a person; **Resolved** on **Overview** also counts those a person finished. **Cost per conversation** is what Caplo charged for platform fees, AI and speech, without tests, evaluations, phone numbers, phone minutes and robot calls. See [Cost reports](/usage/cost-reports/).

## Website widget funnel

On **Analytics**, the **Website widget** tab follows page views of your site that loaded the website widget: how many opened the chat, started a conversation and engaged, meaning the visitor sent a message. It shows each rate against the previous period, the rates by day, and **Where the widget was used**, a table by **Installation**, **Page**, **Device** or **Country**.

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

**Website visitors**, on the **Channels & visitors** tab of **Analytics**, counts website conversations by whether Caplo recognised the visitor. A visitor is recognised when they consented to analytics and the channel [recognises returning visitors](/channels/website-widget/settings/#recognise-returning-visitors), or when they signed in.

| Figure           | Meaning                                                                                                                                         |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| **Recognised**   | Conversations whose visitor Caplo recognised.                                                                                                   |
| **Returning**    | Recognised conversations whose visitor had an earlier conversation with your workspace, on any channel, still within its retention.             |
| **New**          | Recognised conversations that are not returning.                                                                                                |
| **Unrecognised** | Conversations without a visitor key: no consent, recognition off or an older widget.                                                            |
| **Visitors**     | Distinct recognised visitors. The **Conversations per visitor** card shows how many had 1, 2, 3 to 5, or 6 or more conversations in the period. |

The card counts from your first website conversation that carried a visitor key, and says from which date. Signing in, `forgetVisitor()` or erasing that conversation never moves this date. Until a visitor key is first used, the card shows no counts. A visitor whose key expired, who cleared their browser or who used another device counts as new again; a visitor who signs in is counted under their sign-in, separately from their earlier anonymous conversations. The **Visitors** filter above **Countries** limits the location, device, arrival and page cards to new, returning or unrecognised website visitors, and **Conversation volume** on the **Summary** tab can be grouped by **Visitor type**. **Customers** counts only customers identified by a sign-in, phone number or messaging account, never visitor keys. In the [inbox](/operate/conversations-inbox/#read-a-conversation), a returning visitor’s conversation shows how many earlier conversations they had, without linking to them.

## How far back it reaches

Outcomes, analytics and conversation lists are built from trace data, so they reach back only as far as the workspace’s **Trace retention**. See [Data and privacy](/operate/data-and-privacy/#retention). Charges in **Activity** are kept separately.

## Trace a test chat with Monitor

Open the agent and select **Try it**, then **Turn on live test**. The panel has two tabs, **Chat** and **Monitor**; select **Expand** to see them side by side. Monitor shows each turn of the test as it runs, with its latency, model calls and tokens.

| View          | Shows                                                                                                                                                    |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Timeline**  | Each turn’s steps in order: model calls, routing, tools, confirmations, sub-agents, knowledge searches and policy checks. Select a step for its details. |
| **Waterfall** | Each finished turn as nested timed spans, to see where the time went.                                                                                    |
| **Log**       | The raw execution events.                                                                                                                                |

Filter by **Agent**, by **Step**, or with **Errors only**. A step’s details include, depending on its kind:

* For a model call: the model, provider, which key paid for it, tokens in and out, and the stop reason.
* For a tool: the package and version, whether it reads or changes data, the attempt, queue and run time, cold start and confirmation.
* For a sub-agent, a knowledge search or a policy check: its result, the sources and chunks found, or the limit used.
* For a failure: the error code, the failing component and whether it can be retried.

**Copy trace ID** and **Copy step ID** give identifiers to quote to [support](/resources/support/). **Export** downloads the test’s events as JSON. See [Test an agent](/agents/testing/).

## Investigate a bad answer

1. **Find the conversation.** Start from **Recent failed conversations** on **Overview**, a customer’s rating, a conversation ID a customer gave you, or the **Conversations** filters: **Status** **Failed**, or **Agent**, **Version** and **Has errors** under **Advanced filters**.
2. **Read the transcript.** Note the exact customer message that went wrong and the agent version shown at the top.
3. **Open the tool calls.** Under the agent’s reply, select **Show tool calls**. Check each call’s outcome and reason, the arguments the agent sent, and **Result the model read**. A wrong answer often comes from a tool that failed, returned the wrong data, or was never called.
4. **Check the turn.** The **Activity** tab shows the turn’s status, latency, sub-agent calls, knowledge searches and any error code with its meaning.
5. **Reproduce it.** Open the agent’s **Try it** panel. In the version menu choose the published version the customer used instead of **Test your edits**, send the same message, and follow it in **Monitor**. Tool packages have their own invocation logs; see [Versions and logs](/tools/versions-and-logs/).
6. **Fix it and keep it fixed.** Change the instructions, knowledge or tool, add the conversation as an [eval case](/agents/evals/), then [publish](/agents/publishing/) and update the channel to the new version.

Note

Tool call details are visible to Owners, Admins and Supervisors. Builders, Auditors and Viewers see that a turn called tools, but not the arguments or results.

## Related

* [Work in the Conversations inbox](/operate/conversations-inbox/)
* [Usage and charges pages](/usage/usage-and-statements/)
* [Write and run evals](/agents/evals/)
