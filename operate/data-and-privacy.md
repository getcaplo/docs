# Data retention and privacy

> What Caplo keeps about your conversations, how long transcripts and traces are kept, how to limit call length, and how conversation data is removed.

Open **Settings**, then **Data & privacy**, to choose how long Caplo keeps conversation data and how long a voice call may last. Every member can see these settings; only Owners and Admins can change them. Each change is recorded in the [audit log](/operate/audit-log/).

## What Caplo stores

| Data                          | What it holds                                                                                                                                                                                                                                                                                                     | Kept for                                          |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| **Transcripts**               | The messages between the customer, the agent and your team, internal notes, and who the customer is (their name, email address, phone number or Instagram handle), which everyone who can read conversations sees.                                                                                                | **Transcript retention**                          |
| **Traces**                    | What each turn did: steps, models, tools and sub-agents called, statuses, error codes, timings, token counts and cost estimates. The conversation list, its counts and the [analytics](/operate/monitor-and-analytics/) are built from them.                                                                      | **Trace retention**                               |
| **Widget page views**         | For the [website widget funnel](/operate/monitor-and-analytics/#website-widget-funnel): each page view that loaded the widget and whether its chat was opened, with the page without its query, the visitor’s country and device type, and the time to the minute. No visitor or conversation identifier is kept. | **Trace retention**                               |
| **Test traces**               | The trace data of live tests and eval runs.                                                                                                                                                                                                                                                                       | 7 days                                            |
| **Usage and billing records** | Quantities and charges for your [usage pages and statements](/billing/receipts-and-invoices/).                                                                                                                                                                                                                    | Kept for billing, separately from these settings  |
| **Audit log**                 | Administrative and sensitive actions.                                                                                                                                                                                                                                                                             | Append-only: entries cannot be changed or deleted |
| **Visitor details**           | Where a conversation came from, recorded once when it starts. See [Visitor details](#visitor-details).                                                                                                                                                                                                            | With the conversation                             |

## Visitor details

When a conversation starts, Caplo records where it came from, once. It is never updated later in the conversation, and it is never given to your agents.

| Channel                | What is recorded                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Website widget**     | The approximate location (country, region and city) and network (its number and organization) of the visitor’s IP address, when it is a public address; the browser, operating system and their major versions, and the device type (desktop, mobile, tablet or other); whether the visitor is a known bot; the page the chat started on (its address without the query, except `utm_` parameters, and without the fragment); the site that linked to that page; the `utm_source`, `utm_medium`, `utm_campaign`, `utm_term` and `utm_content` campaign parameters; the first page the visitor opened in the browser tab and the other site that sent them there; a small, medium or large window size; the browser’s time zone and language. |
| **Phone and WhatsApp** | The country of the customer’s phone number.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Other channels**     | Nothing.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |

Caplo never stores the visitor’s full IP address or the browser’s full user agent string. It keeps only the network part of the address (the first three numbers of an IPv4 address, or the first 48 bits of an IPv6 address) with the conversation; the console and analytics never show it. The location comes from Caplo’s own copy of the [DB-IP](https://db-ip.com) Lite databases, not from a third party at the time of the chat, so it can be wrong or missing. With [analytics consent](#browser-storage), the widget remembers the tab’s first page and referring site in the tab’s session storage, which the browser clears when the tab closes; without it, the first page and its referring site are not recorded. Anything that is not known is left empty.

The conversation’s panel in the [inbox](/operate/conversations-inbox/#read-a-conversation) shows a website visitor’s **Location**, **Network**, **Device** (type, browser and operating system with their major versions), whether they are a known **Bot**, the page the chat **Started on**, the page they **Landed on** when it differs, the site it was **Referred by** and the **Campaign**, with the DB-IP credit whenever a location or network from the IP address shows; for a phone or WhatsApp conversation, **Location** is the number’s country. The window size, time zone and language are recorded but not shown there. **Analytics** counts conversations by them in **Countries**, **Regions**, **Devices**, **Browsers**, **Operating systems**, **How visitors arrived**, **Referring sites**, **Campaigns**, **Entry pages** and **Landing pages**. Conversations from known bots are left out of conversation analytics. Visitor details follow the conversation’s retention and are deleted with it.

## Browser storage

The website widget keeps two entries in the visitor’s browser, both in the tab’s session storage, which the browser clears when the tab closes. It sets no cookies.

| Name                                   | What it holds                                                                                                 | Purpose                                                                   | Consent                                                                                                                                                                                                                                                               |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `caplo:widget:v2:<origin>:<widget ID>` | The visitor’s current conversation session.                                                                   | Restores the chat the visitor started after a reload or on the next page. | Not needed: it keeps the conversation the visitor asked for. `data-persistence="none"` turns it off.                                                                                                                                                                  |
| `caplo:landing`                        | The page the tab first landed on (without its query, except `utm_` parameters) and the site that referred it. | Shows where conversations began in analytics.                             | Follows the channel’s [analytics consent](/channels/website-widget/settings/#analytics-consent) and your page’s [consent signal](/channels/website-widget/javascript-api/#analytics-consent). Withdrawing consent deletes it. `data-persistence="none"` turns it off. |

## Where your data is hosted

Caplo runs on Microsoft Azure in the United States (East US). Caplo does not use your agents’ conversations or your business data to train AI models, and Caplo staff do not read those conversations. To answer, the AI and speech providers your agents use process the conversation content they are given; see [Providers](/providers/). A data processing agreement is available on request from [Caplo support](/resources/support/).

## Retention

![Retention & content in Settings, Data & privacy](/_astro/settings-data.BCwSAEwe_25InQw.webp)

| Setting                  | Choices                          | Default | Applies to                                                                       |
| ------------------------ | -------------------------------- | ------- | -------------------------------------------------------------------------------- |
| **Transcript retention** | 7 days, 30 days, 90 days, 1 year | 30 days | Channel conversations, counted from their last message or from when they closed. |
| **Trace retention**      | 7 days, 30 days, 90 days         | 90 days | Production execution timelines and analytics.                                    |

On a plan, **Transcript retention** can’t be longer than the conversation history the plan keeps, shown in [Compare plans](/billing/#compare-plans); Enterprise chooses any length. Longer choices are marked as needing a higher plan. When a downgrade lowers the limit below your setting, the setting is kept for 7 more days, then lowered to the limit and older transcripts are deleted. See [Plan limits](/billing/plan-limits/).

1. Open **Settings** > **Data & privacy**.
2. Under **Retention & content**, choose **Transcript retention** and **Trace retention**.
3. Save. If someone else changed retention since you opened the page, Caplo refuses the save; discard, review the current values and save again.

How it takes effect:

* A shorter period also applies to records you already have. Older transcripts are deleted on the next cleanup run, and older trace data within minutes.
* A transcript is never deleted while its conversation is still open, and a conversation that is waiting for the outcome of a tool write is kept until that outcome is settled.
* Conversations only appear in **Conversations** and in analytics while their trace data is kept. If you keep transcripts longer than traces, older conversations drop out of the list before their transcripts are deleted.

Shortening retention deletes data

When you shorten either period, everything older than the new period is permanently deleted at the next cleanup. Export what you need first, for example with **Download transcript** in the inbox or a CSV from the [Usage](/usage/usage-and-statements/#export) page.

## Maximum call duration

Under **Voice calls**, **Maximum call duration (minutes)** limits every voice call in the workspace, on the phone and in the website widget. Enter a whole number from 5 to 240. Until you set one, the platform default of 60 minutes applies. On a plan, calls also stop at the plan’s longest call, shown in [Compare plans](/billing/#compare-plans).

The caller hears a warning one minute before the limit and a goodbye when the call reaches it. The call then ends with the reason **Time limit reached** in the inbox. A change applies to calls that start after it; a call in progress keeps the limit it started with.

## Deleting conversation data

The console has no control to delete a single conversation or one customer’s data. Conversations are removed when their retention period ends. To shorten how long everything is kept, lower **Transcript retention** and **Trace retention**.

If you need a specific conversation erased before then, for example to honor a customer’s request, contact [support](/resources/support/) with its conversation ID; **Copy conversation ID** is in the conversation’s **More actions** menu. To remove what Caplo holds about a verified customer’s link to your accounts, see [Account links and revocation](/identity/account-links-and-revocation/).

## Related

* [Work in the Conversations inbox](/operate/conversations-inbox/)
* [Audit log](/operate/audit-log/)
* [Workspaces and roles](/concepts/workspaces-and-roles/)
