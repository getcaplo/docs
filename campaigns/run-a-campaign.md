# Run a campaign

> Send an approved WhatsApp template to the people in your lists, once, at a set time or on repeat, inside the hours you allow, then follow who was reached and what they said while your agent answers every reply.

A campaign sends one approved WhatsApp template to many people at once, from one of your WhatsApp numbers. Each message starts a conversation, and the agent that answers on that number takes every reply, as it does when a customer writes first. Campaigns currently send WhatsApp messages; the other channels in the console show **Coming later**.

Reaching someone who has no open conversation with you is always a campaign, even when it is one person, so consent, opt-outs and limits are checked in one place.

Campaigns are under **Engage**, then **Campaigns**, in the console: **Overview**, **All campaigns**, **Audiences**, **Templates**, **Calendar** and **Senders and rules**. If **Campaigns** shows only **Templates**, campaigns are not turned on for your workspace; ask [Caplo support](/resources/support/).

## Before you start

* **A WhatsApp number with an agent.** A number connected under **Integrations** and a WhatsApp channel serving a published agent on it. See [Connect WhatsApp](/channels/whatsapp/).
* **A handoff to your team.** WhatsApp requires that people can reach a person. The number’s channel must hand conversations to your team (the **Conversations** inbox or a handoff destination), and every agent answering on it must be allowed to transfer to a human. See [Hand off to a person](/agents/handoff-and-end-actions/#allow-an-action).
* **An approved campaign template** for that number’s account, made in **Campaigns** > **Templates**. See [Message templates](/channels/whatsapp/#message-templates).
* **A list of people who agreed** to hear from you on WhatsApp. See [Audiences and opt-outs](/campaigns/audiences-and-opt-outs/).
* **A role that can manage campaigns.** Owners and Admins create, schedule, pause and stop campaigns, import lists and change the sending rules. Every other role can see campaigns and their results. See [Workspaces and roles](/concepts/workspaces-and-roles/).

## Create a campaign

Select **New campaign** on **Overview** or **All campaigns**. The campaign is saved as a draft at each step, and **Save and close** keeps it for later. Nothing is sent until you schedule it.

1. **Channel.** Enter a **Campaign name**, which only your team sees, and keep **WhatsApp message**.

2. **Message.**

   * **Send from**: the WhatsApp number. If its quality or setup limits it, the reason shows under the field.
   * **Template**: an approved campaign template of that number’s account. Its category sets the campaign’s purpose: a **Marketing** template is a promotion, a **Utility** template is a service update. A promotion goes only to people with recorded WhatsApp consent who haven’t stopped promotions, and never to US numbers.
   * **Agent**: the agent that answers replies on the number, from its channel. It is recorded when you schedule the campaign.
   * **Fill the blanks**: every blank in the template takes a column from your lists, or **The same text for everyone**. A column can be empty for some people, so give it an **If empty, use** text; WhatsApp refuses an empty blank. The first blank starts as `first_name` with “there” when your lists have names. A media header takes the HTTPS link WhatsApp downloads it from, and a button’s link ending or code to copy is filled like a blank.

   The **Preview** shows the message with each column blank named, such as `[first_name]`.

3. **Audience.** Tick the lists under **Send to** and any under **Leave out**, then select **Count who it reaches**. See [Who is reached](#who-is-reached).

4. **Start.**

   * **When**: **Start now**, **At a set time**, or **Repeat** on chosen weekdays from a **First send**. Times are in your browser’s time zone, and a repeat sends at the first send’s time on each chosen weekday.
   * **Hours people may be reached, in their own time zone**: they start as your [sending rules](#senders-and-rules) and can only be narrowed, in hours and in days.
   * Tick the consent confirmation: that these people gave your business their number and agreed to hear from it on WhatsApp (for a marketing template, including offers), that you can show their consent if asked, and that nothing in the campaign breaks WhatsApp’s [Business Messaging Policy](https://business.whatsapp.com/policy), such as offers for products it doesn’t allow or asking for card or ID numbers.
   * Read **Before it starts** and the **Estimated cost**, then select **Start campaign** or **Schedule campaign**.

Scheduling fixes the campaign’s setup: the number, template, agent, blanks, lists, schedule and hours. To change any of it, select **Duplicate** and schedule the copy. Who confirmed consent, and when, is kept with the campaign and shown in its **Details**.

### Checks before it starts

**Before it starts** lists what the campaign needs. It can’t be scheduled until every item marked to fix is fixed:

* The WhatsApp number is ready, a channel answers on it, and its quality is not low. Medium quality is a warning: if people block or report the campaign, WhatsApp can lower your limit or stop the number.
* The number’s WhatsApp business profile lists an email, a website or an address, so people can tell who is messaging them. Add one to the number’s profile in WhatsApp Manager; Caplo reads the profile when it syncs the account.
* WhatsApp approved the template, its category is **Marketing** or **Utility**, and you chose its current wording. A note says when WhatsApp paces the template, sending to a first group and waiting for their reactions before the rest.
* The number’s channel hands people to your team, and every agent answering on it can transfer to a person.
* The blanks match the template’s and every one is filled: a column blank that is empty for some people has an **If empty** text, the chosen lists have every column a blank uses, and every fixed or **If empty** text is one WhatsApp accepts (for example, at most 512 characters, without `{{` or `}}`).
* The hours fit your sending rules, and the schedule is complete and not in the past.
* You counted who it reaches with its current setup, and at least one person can be reached.
* New conversations aren’t paused for the workspace or the campaign’s agent or channel, by the balance, the plan or a [spend budget](/usage/spend-budgets/). When your workspace pays from a prepaid balance, the balance also covers what the estimate charges to it.
* The agent can read every person’s columns. See [What the agent reads](/campaigns/audiences-and-opt-outs/#what-the-agent-reads).
* How many days WhatsApp’s daily limit for your business makes it take, when that is more than one.

**Start now** on a scheduled campaign runs the checks again.

## Who is reached

**Count who it reaches** shows how many people the chosen lists hold and who is left out, in this order:

| Left out                       | Why                                                                                                                                                      |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Listed more than once**      | Each number is reached once per run, even when it is in several lists.                                                                                   |
| **No consent for WhatsApp**    | Promotions reach only people with recorded WhatsApp consent.                                                                                             |
| **In a list you left out**     | It is in a list under **Leave out**.                                                                                                                     |
| **Opted out**                  | They stopped all messages. See [Opt-outs](/campaigns/audiences-and-opt-outs/#opt-outs).                                                                  |
| **Stopped promotions**         | They stopped promotions, or opted back in after opting out and their WhatsApp consent is not dated after that opt-out. Service updates still reach them. |
| **Reached too often**          | More promotions than your [frequency rule](#senders-and-rules) allows. Service updates don’t count.                                                      |
| **US numbers**                 | WhatsApp doesn’t deliver marketing messages to US numbers.                                                                                               |
| **Not on WhatsApp**            | An earlier campaign found the number has no WhatsApp in the last 30 days.                                                                                |
| **No time zone the hours fit** | The number’s time zones never fall inside the campaign’s hours.                                                                                          |

The count is from the lists as they are now. A campaign copies the people in its lists when each run starts, so people added later are included and people who opted out meanwhile are not. Opt-outs and the frequency rule are checked again before each message.

## Hours and time zones

Each person is messaged only inside the campaign’s hours and weekdays and the workspace’s current [sending rules](#senders-and-rules), in their own time zone: the one in the list’s time zone column, or else the zones of their number. A number that may be in more than one time zone is messaged only at a time inside the hours in all of them. A send can run past its start day, as people are reached when their hours open.

Messages go as fast as the number and WhatsApp allow. WhatsApp limits how many new people your business reaches in 24 hours, shared by all its numbers and campaigns. Once the limit is reached, campaigns carry the rest over and go on as people reached more than 24 hours ago leave the count. If WhatsApp raises the limit meanwhile, campaigns use it within minutes. A message held back by the limit that wasn’t sent within its day is tried once more.

## Pause, resume and stop

The campaign’s page shows the actions its status allows:

| Status        | Actions                                         | What happens                                                                                                                                                                                                     |
| ------------- | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Draft**     | **Continue editing**, **Duplicate**, **Delete** | Nothing is sent.                                                                                                                                                                                                 |
| **Scheduled** | **Start now**, **Cancel schedule**              | Waits for its time. **Start now** sends the next run at once; a repeating campaign keeps its later runs. **Cancel schedule** returns it to draft. A repeating campaign that already ran offers **Stop** instead. |
| **Sending**   | **Pause**, **Stop**                             | People are messaged as their hours open.                                                                                                                                                                         |
| **Paused**    | **Resume**, **Stop**                            | Nobody new is messaged, and messages not yet handed to WhatsApp are held back. Replies still reach your agent. **Resume** goes on with the people not reached yet.                                               |
| **Completed** | **Duplicate**                                   | Everyone was reached or ran out of tries.                                                                                                                                                                        |
| **Stopped**   | **Duplicate**                                   | Final. People not reached by then never are, and a repeating campaign runs no more.                                                                                                                              |

A repeating campaign sends on each chosen weekday until you stop it. If a repeat comes while the previous run is still sending, that repeat is skipped and the **Activity** says so.

### Automatic pauses

A campaign pauses itself, and its page says why, when:

* WhatsApp pauses or rejects its template, or moves it to another category.
* WhatsApp lowers its number’s quality to low, or the number can’t send.
* Its number’s channel now answers with another agent than the one recorded when it was scheduled. A new release of the same agent goes on sending.
* Its number’s channel can no longer hand people to your team.
* The workspace’s balance or plan is holding new sends. See [Balance and payments](/billing/balance-and-payments/).
* Campaigns were turned off for the workspace.

Fix the cause, then select **Resume**. Resume checks the number, its handoff and the template again, and the campaign stays paused while one of them fails. It goes on with the template’s current approved wording when its blanks still fit, and the template’s current category sets the rules: if WhatsApp moved the template to **Marketing**, the people not reached yet are reached only as for a promotion (with WhatsApp consent, not on US numbers, and within the frequency rule).

Some holds don’t pause the campaign: it waits and goes on by itself, and **Senders and rules** shows until when.

* When WhatsApp asks a number to send more slowly, its campaign sends wait a minute.
* When WhatsApp’s spam rate limit refuses a number’s sends, its campaign sends stop for 24 hours. The people it refused are tried once more after that.

## Results and people

**Overview** shows the last 30 days: people in campaigns, people reached (delivered), conversations, opt-outs and what was spent. Below are **Needs attention** (paused campaigns, numbers that can’t send at full pace, templates WhatsApp refused), **Sending now** and **Coming up**. **Calendar** shows each week’s sends, including the planned repeats of scheduled campaigns.

A campaign’s page shows **In the campaign**, **Sent**, **Read** (of messages delivered), **Replied** and **Spent**, with its progress. For a repeating campaign, choose one run or **Every run**.

* **Results** shows **How far people got**: in the campaign, sent, delivered, read and replied, each step counting everyone who got at least that far. Below are the other outcomes: not on WhatsApp, not delivered, held by WhatsApp’s daily limit or a pause on the number (not sent within its day because the limit was reached or WhatsApp paused the number’s sends), stopped promotions (a promotion to someone who had stopped promotions), opted out in the conversation, had opted out before (of all messages), reached too often, wrote to you first, skipped, and not reached before it stopped. **Messages per hour** follows the sends. **What people said** counts the people who wrote back, and of them those who agreed, were handed to a person or opted out.
* **Not on WhatsApp.** WhatsApp can’t be asked ahead of time whether a number has WhatsApp; a failed send is the answer. WhatsApp doesn’t charge for those messages, and your other WhatsApp campaigns skip the numbers for 30 days. Select **Save them as a list** to keep those people, with their columns and consent, as a new list.
* **People** lists each person’s latest status, why a message failed or was skipped, the tries, and a link to the **Conversation**. Search by a whole number in international form, filter by status, or select **Download as CSV**. People are kept for 30 days after a run ends; the counts stay.
* **Details** shows the fixed setup, **What people get**, and the **Activity**: who made, scheduled, paused, resumed or stopped the campaign, automatic pauses with their reason, and when each run started and finished. Member actions and automatic pauses are also in the [audit log](/operate/audit-log/), where an automatic pause shows **Caplo** as who did it.

| Person status                                  | Meaning                                                      |
| ---------------------------------------------- | ------------------------------------------------------------ |
| **Waiting**                                    | Not messaged yet, or waiting for their hours or another try. |
| **Sending**, **Sent**, **Delivered**, **Read** | The message’s latest status from WhatsApp.                   |
| **Replied**                                    | They wrote back, and your agent answers them.                |
| **Opted out**                                  | They opted out in the conversation.                          |
| **Not delivered**                              | WhatsApp couldn’t deliver it; the reason says why.           |
| **Reached too often**                          | The frequency rule left them out when their turn came.       |
| **Wrote to you first**                         | They messaged you before the campaign reached them.          |
| **Skipped**                                    | Not sent; the reason says why, for example opted out.        |
| **Not reached**                                | The campaign stopped first.                                  |

When WhatsApp holds back a promotion because the person already had many from businesses, the campaign tries once more after 24 hours, inside their hours, then skips them.

Members whose role can read conversations can tick **Show full numbers**; everyone else sees numbers masked. **What people said** is shown to them too.

### What a campaign costs

**Estimated cost**, on the **Start** step and on the page of a draft or scheduled campaign before its first run, or of a repeating campaign, prices the people the campaign can reach now, at today’s prices:

* **Caplo**: your plan’s conversation fee times the conversations, one for each person. It shows **Not priced** when no conversation fee applies to your workspace.
* **Meta**: for each recipient country, the people times Meta’s charge for the template’s category there. Meta bills this to your WhatsApp Business account. A country with no published rate is listed with **No rate** and left out of the total.

The estimate counts one conversation for each person and leaves out the AI your agent uses to answer replies, so **Spent** can be higher: a person whose thread goes past 20 agent replies or 24 hours counts as another [conversation](/billing/how-billing-works/#platform-fees).

The estimate is counted again each time it is shown. When your workspace pays from a prepaid balance, a campaign can’t be scheduled while the balance is less than what the estimate charges to it.

**Spent** is what the campaign’s conversations have cost so far: Caplo’s charges, plus what is billed to your own accounts, which is Meta’s fees on your WhatsApp Business account and AI on your own provider keys. It says “At least” while Meta hasn’t reported the price of some messages. Members who can view usage see it. See [How billing works](/billing/how-billing-works/#whatsapp-charges).

## Senders and rules

**Senders** lists your WhatsApp numbers with how many messages a second WhatsApp lets each send, its latest quality report, and **Ready**, **Limited** or **Not ready**. Each business shows how many new people it reached in the last 24 hours against WhatsApp’s daily limit. Campaign sends wait until WhatsApp has reported that limit.

**Sending rules** apply to every campaign in the workspace. Owners and Admins change them:

* **Hours people may be reached, in their own time zone**, and the weekdays. An end before the start runs past midnight, and the same start and end allows the whole day. Narrowing them also narrows campaigns already scheduled or sending; widening them leaves each campaign’s own hours as they are.
* **Don’t send the same person too many promotions**: at most 1 to 10 promotions in 1 to 30 days, counted across every campaign. Service updates don’t count, so a booking or payment reminder is never held back by last week’s offer.
* **Opt-out words**: a reply that is only one of these words, in any letter case, opts the person out of every campaign. STOP always does, and so does WhatsApp’s **Stop promotions** button for promotions. Add up to 20 words of your own.

The page also lists the rules WhatsApp sets, which every campaign follows.

## Related

* [Audiences and opt-outs](/campaigns/audiences-and-opt-outs/)
* [Connect WhatsApp](/channels/whatsapp/)
* [Work in the Conversations inbox](/operate/conversations-inbox/)
