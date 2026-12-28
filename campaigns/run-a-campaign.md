# Run a campaign

> Send an approved WhatsApp template, or have your agent call people from your phone number or on WhatsApp, once, at a set time or on repeat, inside the hours you allow, then follow who was reached and what they said.

A campaign reaches many people at once on one channel:

* **WhatsApp message.** It sends one approved WhatsApp template from one of your WhatsApp numbers. Each message starts a conversation, and the agent that answers on that number takes every reply, as it does when a customer writes first.
* **Phone call.** Your agent calls each person from one of your phone numbers and talks with them, starting with a greeting you write. See [Phone call campaigns](#phone-call-campaigns).
* **WhatsApp call.** Caplo asks each person on WhatsApp to allow calls from your number, then your agent calls those who allow it. See [WhatsApp call campaigns](#whatsapp-call-campaigns).

Reaching someone who has no open conversation with you is always a campaign, even when it is one person, so consent, opt-outs and limits are checked in one place.

Campaigns are under **Build**, then **Campaigns**, in the console: **Summary**, **All campaigns**, **Audiences**, **Templates**, **Calendar** and **Senders and rules**. If there is no **Campaigns** and **Templates** is directly under **Build**, campaigns are not turned on for your workspace; ask [Caplo support](/resources/support/).

## Before you start

For a WhatsApp message campaign:

* **A WhatsApp number with an agent.** A number connected under **Channel accounts** and a WhatsApp channel serving a published agent on it. See [Connect WhatsApp](/channels/whatsapp/).
* **A handoff to your team.** WhatsApp requires that people can reach a person. The number’s channel must hand conversations to your team (the **Conversations** inbox or a handoff destination), and every agent answering on it must be allowed to transfer to a human. See [Hand off to a person](/agents/handoff-and-end-actions/#allow-an-action).
* **An approved campaign template** for that number’s account, made in **Campaigns** > **Templates**. See [Message templates](/channels/whatsapp/#message-templates).
* **A list of people who agreed** to hear from you on WhatsApp. See [Audiences and opt-outs](/campaigns/audiences-and-opt-outs/).

For a phone call campaign:

* **A phone number that can place calls, with an agent.** A Twilio or Telnyx number you connected, or a Caplo number Caplo has allowed to place calls, with a phone channel serving a published agent on it. A Twilio number needs a termination domain and a Telnyx number an FQDN connection. See [Phone calls](/channels/phone/).
* **Campaign calls in your plan.** Standard, Pro and Business include **Campaign calls at once**; see [Calls at once](#calls-at-once).
* **A list of people who agreed to calls.** Marketing calls need each person’s consent to calls, and marketing calls to US numbers need their written consent. See [Consent and proof](/campaigns/audiences-and-opt-outs/#consent-and-proof).
* **For marketing calls to US numbers, a current copy of the Do Not Call registry.** See [US National Do Not Call Registry](/campaigns/audiences-and-opt-outs/#us-national-do-not-call-registry).

For a WhatsApp call campaign:

* **A WhatsApp number that can call people, with an agent.** The number must meet the [calling prerequisites](/channels/whatsapp/#calls-to-customers), and a WhatsApp channel serving a published agent must answer on it.
* **An approved Call permission template** for that number’s account, made in **Campaigns** > **Templates**. See [Call permission templates](/channels/whatsapp/#call-permission-templates).
* **A handoff to your team.** WhatsApp requires that people can reach a person. The number’s channel must hand conversations to your team (the **Conversations** inbox or a handoff destination), and every agent answering on it must be allowed to transfer to a human. See [Hand off to a person](/agents/handoff-and-end-actions/#allow-an-action).
* **Campaign calls in your plan.** See [Calls at once](#calls-at-once).
* **A list of people who agreed to calls.** See [Audiences and opt-outs](/campaigns/audiences-and-opt-outs/).

For every campaign:

* **A role that can manage campaigns.** Owners and Admins create, schedule, pause and stop campaigns, import lists and change the sending rules. Every other role except Agent can see campaigns and their results. See [Workspaces and roles](/concepts/workspaces-and-roles/).

## Create a campaign

Select **Create campaign** on **Summary** or **All campaigns**. The campaign is saved as a draft at each step, and **Save and close** keeps it for later. Nothing is sent until you schedule it.

1. **Channel.** Enter a **Campaign name**, which only your team sees, and choose **WhatsApp message**, **WhatsApp call** or **Phone call**. **WhatsApp call** can be chosen once one of your WhatsApp numbers can call people, and **Phone call** once one of your phone numbers can place calls. A draft keeps the channel it was made with.

2. **Message.** For a WhatsApp message:

   * **Send from**: the WhatsApp number. If its quality or setup limits it, the reason shows under the field.
   * **Template**: an approved campaign template of that number’s account. Its category sets the campaign’s purpose: a **Marketing** template is a promotion, a **Utility** template is a service update. A promotion goes only to people with recorded WhatsApp consent who haven’t stopped promotions, and never to US numbers.
   * **Agent**: the agent that answers replies on the number, from its channel. It is recorded when you schedule the campaign.
   * **Fill the blanks**: every blank in the template takes a column from your lists, or **The same text for everyone**. A column can be empty for some people, so give it an **If empty, use** text; WhatsApp refuses an empty blank. The first blank starts as `first_name` with “there” when your lists have names. A media header takes the HTTPS link WhatsApp downloads it from, and a button’s link ending or code to copy is filled like a blank.

   The **Preview** shows the message with each column blank named, such as `[first_name]`.

   For a phone call:

   * **Call from**: the phone number. Its provider and [STIR/SHAKEN attestation](#callers) show under the field, and a number that can’t call yet says why.
   * **Agent**: the agent that answers on the number’s phone channel, which talks with each person who answers. It gets the greeting and the person’s columns, so it knows why it called. It is recorded when you schedule the campaign.
   * **Greeting**: the agent’s first words when the person answers, up to 500 characters. Say who you are and why you’re calling. See [The greeting](#the-greeting).
   * **If voicemail answers**: **Leave the greeting** or **Hang up and try again**. See [Answering machines and voicemail](#answering-machines-and-voicemail).
   * **Is this a promotion or offer?**: **Yes, a promotion or offer** makes it a marketing campaign, which needs each person’s consent to calls and leaves out numbers on Do Not Call lists and people who stopped promotions. **No, a service update** is about something they already have with you, such as an order, booking or payment, and also reaches people who only stopped promotions.
   * **Fill the blanks**: each blank in the greeting takes a column from your lists, with an **If empty, use** text, or **The same text for everyone**.

   The **Preview** shows what the agent says when they answer, with each column blank named.

   For a WhatsApp call:

   * **Call from**: the WhatsApp number. If it can’t call people yet, the reason shows under the field.
   * **Permission request**: an approved Call permission template of that number’s account. It is the message Caplo sends first.
   * **Agent**: the agent that answers on the number’s WhatsApp channel, which talks with each person who answers and with anyone who replies to the request. It is recorded when you schedule the campaign.
   * **Greeting**: the agent’s first words when the person answers the call, up to 500 characters. Say who you are and why you’re calling. See [The greeting](#the-greeting).
   * **Fill the blanks**: every blank in the template’s body takes a column from your lists, or **The same text for everyone**, with an **If empty, use** text. **Fill the greeting’s blanks** does the same for the greeting.

3. **Audience.** Tick the lists under **Send to** and any under **Leave out**, then select **Count who it reaches**. See [Who is reached](#who-is-reached).

4. **Start.**

   * **When**: **Start now**, **At a set time**, or **Repeat** on chosen weekdays from a **First send**. Times are in your browser’s time zone, and a repeat sends at the first send’s time on each chosen weekday.
   * **Hours people may be reached, in their own time zone**: they start as your [sending rules](#senders-and-rules) and can only be narrowed, in hours and in days. A phone call campaign from a US number warns when the hours go past what US law allows; US numbers are kept inside the [US calling rules](#us-calling-rules) whatever you choose.
   * Tick the consent confirmation. For WhatsApp: that these people gave your business their number and agreed to hear from it on WhatsApp (for a marketing template, including offers), that you can show their consent if asked, and that nothing in the campaign breaks WhatsApp’s [Business Messaging Policy](https://business.whatsapp.com/policy), such as offers for products it doesn’t allow or asking for card or ID numbers. For phone calls: that these people agreed to be called by you for this purpose and that you can show their consent if asked. A marketing call campaign also asks you to confirm that everyone with a US number in its lists signed a written agreement to get AI voice calls from you for marketing, as their list import records.
   * Read **Before it starts** and the **Estimated cost**, then select **Start campaign** or **Schedule campaign**.

Scheduling fixes the campaign’s setup: the number, template or greeting, agent, blanks, lists, schedule and hours, and for a phone call campaign the voicemail choice, the purpose and the workspace’s [call rules](#senders-and-rules) at that moment. To change any of it, select **Duplicate** and schedule the copy. Who confirmed consent, and when, is kept with the campaign and shown in its **Details**.

### Checks before it starts

**Before it starts** lists what the campaign needs. It can’t be scheduled until every item marked to fix is fixed. For a WhatsApp message campaign:

* The WhatsApp number is ready, a channel answers on it, and its quality is not low. Medium quality is a warning: if people block or report the campaign, WhatsApp can lower your limit or stop the number.
* The number’s WhatsApp business profile lists an email, a website or an address, so people can tell who is messaging them. Add one to the number’s profile in WhatsApp Manager; Caplo reads the profile when it syncs the account.
* WhatsApp approved the template, its category is **Marketing** or **Utility**, and you chose its current wording. A note says when WhatsApp paces the template, sending to a first group and waiting for their reactions before the rest.
* The number’s channel hands people to your team, and every agent answering on it can transfer to a person.
* The blanks match the template’s and every one is filled: a column blank that is empty for some people has an **If empty** text, the chosen lists have every column a blank uses, and every fixed or **If empty** text is one WhatsApp accepts (for example, at most 512 characters, without `{{` or `}}`).
* How many days WhatsApp’s daily limit for your business makes it take, when that is more than one.

For a WhatsApp call campaign:

* The WhatsApp number is ready, meets the [calling prerequisites](/channels/whatsapp/#calls-to-customers), and a channel answers on it.
* A Call permission template is chosen, WhatsApp approved it, and you chose its current wording. Its blanks are filled like a message template’s.
* The greeting is written, and with its **If empty** texts it is one line of at most 500 characters. Every blank in it is filled.
* The number’s channel hands people to your team, and every agent answering on it can transfer to a person.
* Your plan places campaign calls. The check says how many at once.

For a phone call campaign:

* The phone number can place calls, and a channel with an agent answers on it. A number whose carriers don’t fully vouch for its calls to US numbers is a warning: people may see its calls as unverified or spam.
* You chose the purpose and what happens if voicemail answers.
* The greeting is written, and with its **If empty** texts it is one line of at most 500 characters. Every blank in it is filled, and the chosen lists have every column a blank uses.
* Your plan places campaign calls. The check says how many at once.
* For a marketing campaign, your copy of the US Do Not Call registry is current for the numbers it calls. Notes say that answering machines are detected and that marketing calls to US numbers need written consent.

For every campaign:

* The hours fit your sending rules, and the schedule is complete and not in the past.
* You counted who it reaches with its current setup, and at least one person can be reached.
* New conversations aren’t paused for the workspace or the campaign’s agent or channel, by the balance, the plan or a [spend budget](/usage/spend-budgets/). When your workspace pays from a prepaid balance, the balance also covers what the estimate charges to it.
* The agent can read every person’s columns. See [What the agent reads](/campaigns/audiences-and-opt-outs/#what-the-agent-reads).

**Start now** on a scheduled campaign runs the checks again.

## Who is reached

**Count who it reaches** shows how many people the chosen lists hold and who is left out, in this order. For a WhatsApp message campaign:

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

For a phone call campaign:

| Left out                       | Why                                                                                                                                                          |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Listed more than once**      | Each number is called once per run, even when it is in several lists.                                                                                        |
| **No consent for Phone**       | Promotions reach only people with recorded consent to calls.                                                                                                 |
| **In a list you left out**     | It is in a list under **Leave out**.                                                                                                                         |
| **Opted out**                  | They stopped all messages, or they are on the [calls opt-out list](/campaigns/audiences-and-opt-outs/#calls-opt-outs).                                       |
| **Stopped promotions**         | They stopped promotions, or opted back in after opting out and have no written consent to calls dated after that opt-out. Service updates still reach them.  |
| **Reached too often**          | More promotions than your [frequency rule](#senders-and-rules) allows.                                                                                       |
| **On a Do Not Call list**      | Promotions leave out US numbers on your copy of the [US National Do Not Call Registry](/campaigns/audiences-and-opt-outs/#us-national-do-not-call-registry). |
| **No written consent**         | Promotions to US numbers reach only people whose written consent to AI voice calls your list import recorded.                                                |
| **No time zone the hours fit** | The number’s time zones never fall inside the campaign’s hours, or, for a US number, inside the hours the law allows.                                        |

For a WhatsApp call campaign:

| Left out                       | Why                                                                                                                    |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| **Listed more than once**      | Each number is asked and called once per run, even when it is in several lists.                                        |
| **No consent for Phone**       | Promotions reach only people with recorded consent to calls.                                                           |
| **In a list you left out**     | It is in a list under **Leave out**.                                                                                   |
| **Opted out**                  | They stopped all messages, or they are on the [calls opt-out list](/campaigns/audiences-and-opt-outs/#calls-opt-outs). |
| **Stopped promotions**         | They stopped promotions. Service updates still reach them.                                                             |
| **Reached too often**          | More promotions than your [frequency rule](#senders-and-rules) allows.                                                 |
| **Not on WhatsApp**            | An earlier campaign found the number has no WhatsApp in the last 30 days.                                              |
| **No time zone the hours fit** | The number’s time zones never fall inside the campaign’s hours.                                                        |

The count is from the lists as they are now. A campaign copies the people in its lists when each run starts, so people added later are included and people who opted out meanwhile are not. Opt-outs and the frequency rule are checked again before each message or call, and the Do Not Call registry before each marketing call to a US number.

## Hours and time zones

Each person is messaged or called only inside the campaign’s hours and weekdays and the workspace’s current [sending rules](#senders-and-rules), in their own time zone: the one in the list’s time zone column, or else the zones of their number. A number that may be in more than one time zone is reached only at a time inside the hours in all of them. A campaign can run past its start day, as people are reached when their hours open. Calls to US numbers also follow the [US calling rules](#us-calling-rules).

Messages go as fast as the number and WhatsApp allow. WhatsApp limits how many new people your business reaches in 24 hours, shared by all its numbers and campaigns. Once the limit is reached, campaigns carry the rest over and go on as people reached more than 24 hours ago leave the count. If WhatsApp raises the limit meanwhile, campaigns use it within minutes. A message held back by the limit that wasn’t sent within its day is tried once more.

Calls go as fast as your plan’s [campaign calls at once](#calls-at-once) allow.

## Phone call campaigns

A phone call campaign has your agent call each person and talk with them. Each call is a conversation with the agent that answers on the number’s phone channel, and it appears in **Conversations** like any call. Phone call campaigns need no handoff to your team.

### Callers

**Senders and rules** lists your phone numbers under **Phone numbers**, with their provider (Twilio, Telnyx or Caplo number), whether they can place calls and why not, and their STIR/SHAKEN attestation. Every call a campaign places shows that number to the person.

STIR/SHAKEN is how US carriers vouch for the number a call shows. Attestation **A** means carriers vouch for the number’s calls. With **B**, **C**, or none stated for the number, people with US numbers may see its calls as unverified or spam. Caplo reads a Twilio number’s attestation from your account’s approved SHAKEN/STIR registration with Twilio; Telnyx states none per number, and Caplo numbers aren’t US numbers, so it doesn’t apply to them. Attestation never keeps a number from calling.

### The greeting

The greeting is what the agent says first, as soon as the person answers. Write it as one line, such as “Hi `{{first_name}}`, this is Sana from Homeline. I’m calling about your service visit on `{{visit_date}}`.” Each `{{name}}` is a blank, filled from the list column of that name or the text you choose. `{{first_name}}` needs nothing chosen: it takes the `first_name` column, and “there” when it is empty.

The agent then continues the call from the greeting, with the person’s columns as your business’s data about them, never as instructions. See [What the agent reads](/campaigns/audiences-and-opt-outs/#what-the-agent-reads). On a campaign call the agent always says it is an AI assistant when asked.

### How a call goes

1. When a person’s turn comes, inside their hours, Caplo takes one of your campaign call lines and gets an agent ready. Their phone rings only once the agent is ready, so nobody answers into silence.
2. When the call is answered, Caplo listens to tell a person from an answering machine before the agent says anything.
3. A person hears the greeting as soon as they have said hello, and the agent talks with them. When Caplo can’t tell, it treats the call as answered by a person.
4. The call ends when the agent says goodbye, transfers the person or hands them to your team, or when the person hangs up.

During the call, the person can:

* **Ask not to be called again.** The agent records it and their number goes on the [calls opt-out list](/campaigns/audiences-and-opt-outs/#calls-opt-outs). No campaign call, robot call or WhatsApp call rings it again. The results count them as **Asked not to be called**.
* **Ask to be called back later.** The agent records the request, with the time they asked for when they named one, and the campaign’s **What people said** counts them as **Asked for a call back later**. Caplo doesn’t call them back on its own; open their conversation to see what they asked.

### Answering machines and voicemail

When an answering machine answers, the campaign does what you chose under **If voicemail answers**:

* **Leave the greeting**: Caplo waits for the beep, or for the recorded greeting to stop, and then plays your greeting once, without the agent listening for a reply, and hangs up. The person counts as **Voicemail** and isn’t called again by this run. Leaving the greeting uses one of their tries but costs nothing: the agent never replies, so it isn’t a voice conversation.
* **Hang up and try again**: Caplo hangs up without leaving anything, and calls again later while the person has [tries](#tries) left.

When a phone menu, a full mailbox or a “number not available” message answers, or a greeting is cut off before it finished, nothing is left and the person is called again while they have tries left.

Telling a person from a machine uses a small AI model on the first words of each answered call, charged with the call’s AI like your agent’s, at list price or on your own Anthropic key.

### Tries

The workspace’s call rules, under **Senders and rules**, set how many times a person is called (1 to 5 tries) and how long to wait between tries (30 minutes, 1, 2 or 4 hours, or the next day). A campaign keeps the call rules it was scheduled with.

A person is called again after **No answer**, **Busy**, or a voicemail nothing was left on, at the first time inside their hours after the wait. A call that was never placed, because no line was free, they were already on a call or in a conversation with you, or a calling rule held it back, waits without using a try. A call a person answered is never repeated, nor one that left the greeting on voicemail.

### Calls at once

Your plan’s **Campaign calls at once** is how many campaign calls can be ringing or in progress at the same moment, across all your campaigns. It is separate from your plan’s **Phone calls at once**: campaign calls never take a line from people calling you, and a call to your numbers is answered while campaign calls are in progress. Each plan’s number is in [Compare plans](/billing/#compare-plans), and Pro and Business can add more; see [Change or cancel your plan](/billing/change-or-cancel/#add-phone-calls-at-once).

**Keep free for people calling you**, in the call rules, keeps 0, 1 or 2 of your plan’s phone calls at once free: a campaign places a call only while your other phone calls and WhatsApp calls in progress leave that many lines free. On a plan with one phone call at once and no lines kept free, campaigns call only while no other call is in progress.

### US calling rules

Calls to US numbers follow US law, whatever the campaign’s hours:

* **Hours.** Only between 8 am and 9 pm local, narrower in some states, some of which also allow no calls on Sundays or weekends. Caplo works out the state from the number’s area code. A number whose state isn’t known is called only on weekdays from 10 am to 5 pm local, never on any of the state holidays below, and within every state’s limits on how often. Numbers in US territories (Puerto Rico, Guam, the US Virgin Islands, American Samoa and the Northern Mariana Islands) are called within the federal hours.
* **State holidays.** Never on a state legal holiday in Alabama, Louisiana, Pennsylvania, Rhode Island or Utah, whose laws ban calls on them.
* **How often.** Florida, Maryland, Oklahoma and Oregon allow 3 calls to a person in 24 hours, and Maine 1 automated call in 8 hours. Caplo counts every call your workspace places to the number, answered or not, from any campaign or robot call, and a call that would go over the limit waits, without using a try, until it is allowed.
* **Written consent.** Marketing calls by an AI voice to US numbers need each person’s written consent, recorded when you [import the list](/campaigns/audiences-and-opt-outs/#consent-and-proof). People without it are left out.
* **Do Not Call registry.** Marketing calls leave out the numbers on your copy of the [US National Do Not Call Registry](/campaigns/audiences-and-opt-outs/#us-national-do-not-call-registry).

The last calls of a day’s hours are placed a few minutes before they end, so a call never rings outside them.

## WhatsApp call campaigns

A WhatsApp call campaign has two steps. First it sends the Call permission template, which asks the person to allow WhatsApp calls from your number. People who allow calls are then called by your agent. People who already allowed calls from the number skip the request and count as allowed.

* A person who replies to the request message is answered by the agent in chat.
* People on the [calls opt-out list](/campaigns/audiences-and-opt-outs/#calls-opt-outs), which phone calls and WhatsApp calls share, get no request and no call.
* Caplo calls a person only after they allow it. Each run asks a person at most once, and a person who declines isn’t called. WhatsApp sets how soon a number may ask the same person again; people it can’t ask yet are left out of the run.
* A person is called at most 2 times, at least 4 hours apart, inside the campaign’s hours and within the 7 days their permission lasts. A person has 7 days to answer the request.
* After 2 unanswered calls in a row, Caplo stops campaign and automation WhatsApp calls to that person. See [Caplo’s own call rules](/channels/whatsapp/#caplos-own-call-rules).
* Each call is a conversation with the agent that answers on the number’s WhatsApp channel, and it appears in **Conversations**. The call ends when the agent says goodbye, transfers the person or hands them to your team, or when the person hangs up.

## Pause, resume and stop

The campaign’s page shows the actions its status allows:

| Status        | Actions                                         | What happens                                                                                                                                                                                                     |
| ------------- | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Draft**     | **Continue editing**, **Duplicate**, **Delete** | Nothing is sent.                                                                                                                                                                                                 |
| **Scheduled** | **Start now**, **Cancel schedule**              | Waits for its time. **Start now** sends the next run at once; a repeating campaign keeps its later runs. **Cancel schedule** returns it to draft. A repeating campaign that already ran offers **Stop** instead. |
| **Sending**   | **Pause**, **Stop**                             | People are messaged or called as their hours open.                                                                                                                                                               |
| **Paused**    | **Resume**, **Stop**                            | Nobody new is messaged or called, and messages not yet handed to WhatsApp are held back. Replies still reach your agent, and calls in progress finish. **Resume** goes on with the people not reached yet.       |
| **Completed** | **Duplicate**                                   | Everyone was reached or ran out of tries.                                                                                                                                                                        |
| **Stopped**   | **Duplicate**                                   | Final. People not reached by then never are, and a repeating campaign runs no more. Calls in progress finish.                                                                                                    |

A repeating campaign sends on each chosen weekday until you stop it. If a repeat comes while the previous run is still sending, that repeat is skipped and the **Activity** says so.

### Automatic pauses

A campaign pauses itself, and its page says why, when:

* WhatsApp pauses or rejects its template, or moves it to another category.
* WhatsApp lowers its number’s quality to low, or the number can’t send.
* Its phone number can’t place calls, or its WhatsApp number can’t call people.
* Its number’s channel now answers with another agent than the one recorded when it was scheduled. A new release of the same agent goes on sending.
* Its number’s channel can no longer hand people to your team.
* A marketing call campaign needs your copy of the US Do Not Call registry, and it is missing or older than 31 days. Import a new copy, then resume.
* The workspace’s balance or plan is holding new sends. See [Balance and payments](/billing/balance-and-payments/).
* Campaigns were turned off for the workspace.

Fix the cause, then select **Resume**. Resume checks the number, its handoff and the template again (for a phone call campaign, the number and its channel; for a WhatsApp call campaign, the number, its handoff and the template), and the campaign stays paused while one of them fails. A WhatsApp campaign goes on with the template’s current approved wording when its blanks still fit, and the template’s current category sets the rules: if WhatsApp moved the template to **Marketing**, the people not reached yet are reached only as for a promotion (with WhatsApp consent, not on US numbers, and within the frequency rule).

Some holds don’t pause the campaign: it waits and goes on by itself, and **Senders and rules** shows until when.

* When WhatsApp asks a number to send more slowly, its campaign sends wait a minute.
* When WhatsApp’s spam rate limit refuses a number’s sends, its campaign sends stop for 24 hours. The people it refused are tried once more after that.

## Results and people

**Summary** shows the last 30 days: people in campaigns, people reached, conversations, opt-outs and what was spent. Below are **Needs attention** (paused campaigns, numbers that can’t send at full pace, templates WhatsApp refused), **Sending now** and **Coming up**. **Calendar** shows each week’s sends, including the planned repeats of scheduled campaigns.

A WhatsApp message campaign’s page shows **In the campaign**, **Sent**, **Read** (of messages delivered), **Replied** and **Spent**, with its progress. A phone call campaign’s shows **In the campaign**, **Called**, **Answered** (of calls dialed, voicemail not counted), **Talked to the end** and **Spent**. A WhatsApp call campaign’s shows **In the campaign**, **Asked**, **Allowed**, **Answered**, **Talked to the end** and **Spent**. For a repeating campaign, choose one run or **Every run**.

* **Results** shows **How far people got**, each step counting everyone who got at least that far:

  * WhatsApp message: in the campaign, sent, delivered, read and replied. Below are the other outcomes: not on WhatsApp, not delivered, held by WhatsApp’s daily limit or a pause on the number (not sent within its day because the limit was reached or WhatsApp paused the number’s sends), stopped promotions (a promotion to someone who had stopped promotions), opted out in the conversation, had opted out before (of all messages), reached too often, wrote to you first, skipped, and not reached before it stopped. **Messages per hour** follows the sends.
  * Phone call: in the campaign, dialed, answered by a person, and talked to the end, which is a call the agent ended with its goodbye, a transfer or a handoff; a person who hung up first was answered but didn’t talk to the end. Each person counts once, whichever try reached the step. Below are the other outcomes of each person’s last call: voicemail, no answer, busy, failed, asked not to be called, had opted out before, reached too often, skipped, and not reached before it stopped. **Calls per hour** follows the calls dialed.
  * WhatsApp call: asked, allowed, dialed, answered by a person, ended (the call finished) and talked to the end, which is a call the agent ended with its goodbye, a transfer or a handoff; a person who hung up first was answered but didn’t talk to the end. Below are the people who declined, the other outcomes of each person’s last call, and those not reached before it stopped.

* **What people said** counts, from the campaign’s conversations, the people who agreed or booked through the agent, were handed to a person, and opted out. For WhatsApp it also counts the people who wrote back; for phone calls, the people who asked for a call back later, and those who asked not to be called again.

* **Not on WhatsApp.** WhatsApp can’t be asked ahead of time whether a number has WhatsApp; a failed send is the answer. WhatsApp doesn’t charge for those messages, and your other WhatsApp campaigns skip the numbers for 30 days. Select **Save them as a list** to keep those people, with their columns and consent, as a new list.

* **People** lists each person’s latest status, why a message or call failed or was skipped, the tries (for calls, as tries used of the tries allowed), for calls how long they talked, and a link to the **Conversation**. Search by a whole number in international form, filter by status, or select **Download as CSV**. People are kept for 30 days after a run ends; the counts stay.

* **Details** shows the fixed setup, **What people get** (the message, or what the agent says when they answer), for calls the voicemail choice, calls at once and retries, and the **Activity**: who made, scheduled, paused, resumed or stopped the campaign, automatic pauses with their reason, and when each run started and finished. Member actions and automatic pauses are also in the [audit log](/operate/audit-log/), where an automatic pause shows **Caplo** as who did it.

| Person status                                  | Meaning                                                                                         |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| **Waiting**                                    | Not messaged or called yet, or waiting for their hours or another try.                          |
| **Sending**, **Sent**, **Delivered**, **Read** | The message’s latest status from WhatsApp.                                                      |
| **Replied**                                    | They wrote back, and your agent answers them.                                                   |
| **Calling**, **Dialed**                        | A line is taken for their call, or their phone is ringing.                                      |
| **Asked**, **Allowed**, **Declined**           | WhatsApp call campaign: the request was sent, and whether the person allowed calls or declined. |
| **Answered**, **Talked**                       | A person answered. **Talked** means they talked to the end.                                     |
| **Voicemail**, **No answer**, **Busy**         | How their last call ended.                                                                      |
| **Failed**                                     | The call failed, or the message couldn’t be delivered; the reason says why.                     |
| **Opted out**, **Asked not to be called**      | They opted out in the conversation, or asked the agent not to call again.                       |
| **Not delivered**                              | WhatsApp couldn’t deliver it; the reason says why.                                              |
| **Reached too often**                          | The frequency rule left them out when their turn came.                                          |
| **Wrote to you first**                         | They messaged you before the campaign reached them.                                             |
| **Skipped**                                    | Not sent or called; the reason says why, for example opted out.                                 |
| **Not reached**                                | The campaign stopped first.                                                                     |

When WhatsApp holds back a promotion because the person already had many from businesses, the campaign tries once more after 24 hours, inside their hours, then skips them.

Members whose role can read conversations can tick **Show full numbers**; everyone else sees numbers masked. **What people said** is shown to them too.

### What a campaign costs

**Estimated cost**, on the **Start** step and on the page of a draft or scheduled campaign before its first run, or of a repeating campaign, prices the people the campaign can reach now, at today’s prices.

For a WhatsApp message campaign:

* **Caplo**: your plan’s conversation fee times the conversations, one for each person. It shows **Not priced** when no conversation fee applies to your workspace.
* **Meta**: for each recipient country, the people times Meta’s charge for the template’s category there. Meta bills this to your WhatsApp Business account. A country with no published rate is listed with **No rate** and left out of the total.

The estimate counts one conversation for each person and leaves out the AI your agent uses to answer replies, so **Spent** can be higher: a person whose thread goes past 20 agent replies or 24 hours counts as another [conversation](/billing/how-billing-works/#platform-fees).

For a phone call campaign, the estimate calls everyone once and expects a share of them to answer, which it states. **Answered calls** prices each expected answered call at your plan’s voice conversation fee, and shows **Not priced** when no voice conversation fee applies to your workspace. Caplo charges no platform fee per call minute or per try for campaign calls, and a greeting left on voicemail has no voice conversation fee. From a Caplo number, each call also uses [phone minutes](/billing/how-billing-works/#phone-minutes) at the carrier’s cost, a voicemail greeting included. The estimate leaves out phone minutes, and the AI and speech your agent uses, which is charged at list price for providers set to **Caplo’s key**. From your own Twilio or Telnyx number, your carrier bills you for the calls.

For a WhatsApp call campaign, each answered call is one voice conversation, priced at your plan’s voice conversation fee, and shows **Not priced** when no voice conversation fee applies to your workspace. Caplo charges no fee per call minute and uses no phone minutes. Meta charges its per-minute calling rates by the person’s country, in 6-second steps, and the estimate shows them with the cost of the request template.

The estimate is counted again each time it is shown. When your workspace pays from a prepaid balance, a campaign can’t be scheduled while the balance is less than what the estimate charges to it.

**Spent** is what the campaign’s conversations have cost so far: Caplo’s charges, plus what is billed to your own accounts, which is Meta’s fees on your WhatsApp Business account, your phone provider’s charges and AI on your own provider keys. It says “At least” while Meta hasn’t reported the price of some messages. Members who can view usage see it. See [How billing works](/billing/how-billing-works/#whatsapp-charges).

## Senders and rules

**Senders** lists your phone numbers and your WhatsApp numbers.

* **Phone numbers** shows each number’s provider, whether it can place calls or why not, and its [STIR/SHAKEN attestation](#callers), and how many campaign calls your plan places at once. Members whose role can see automations see them.
* **WhatsApp numbers** shows how many messages a second WhatsApp lets each send, its latest quality report, and **Ready**, **Limited** or **Not ready**. Each business shows how many new people it reached in the last 24 hours against WhatsApp’s daily limit. Campaign sends wait until WhatsApp has reported that limit.

**Sending rules** apply to every campaign in the workspace. Owners and Admins change them:

* **Hours people may be reached, in their own time zone**, and the weekdays. An end before the start runs past midnight, and the same start and end allows the whole day. Narrowing them also narrows campaigns already scheduled or sending; widening them leaves each campaign’s own hours as they are. US numbers are also kept inside the [US calling rules](#us-calling-rules).
* **Don’t send the same person too many promotions**: at most 1 to 10 promotions in 1 to 30 days, counted across every campaign and channel. Service updates don’t count, so a booking or payment reminder is never held back by last week’s offer.
* **Opt-out words**: a reply that is only one of these words, in any letter case, opts the person out of every campaign. STOP always does, and so does WhatsApp’s **Stop promotions** button for promotions. Add up to 20 words of your own.
* **Phone calls**: **Tries per person** (1 to 5, 3 unless you change it), **Wait between tries** (2 hours unless you change it) and **Keep free for people calling you** (0, 1 or 2 lines). See [Tries](#tries) and [Calls at once](#calls-at-once).
* **Leave out US numbers on the national Do Not Call registry from marketing calls**, on unless you turn it off. See [US National Do Not Call Registry](/campaigns/audiences-and-opt-outs/#us-national-do-not-call-registry).

The page also lists the rules WhatsApp sets, which every WhatsApp campaign follows.

## Related

* [Audiences and opt-outs](/campaigns/audiences-and-opt-outs/)
* [Connect WhatsApp](/channels/whatsapp/)
* [Phone calls](/channels/phone/)
* [Work in the Conversations inbox](/operate/conversations-inbox/)
