# Phone calls

> Answer calls to a Caplo number or your own Twilio or Telnyx number with an agent, transfer callers to your team, and know what callers hear, what it costs and how to fix common problems.

A phone channel lets customers call an agent. The number is either a **Caplo number** you buy in the console, with nothing to connect, or one from your own Twilio or Telnyx account that you point at Caplo. When someone calls, the agent release the channel serves answers.

A phone channel answers the calls customers make to your number. To call customers, set up robot calls under **Build**, then **Automations**, which call them when your own system sends an event, such as a new order, or run a [phone call campaign](/campaigns/run-a-campaign/#phone-call-campaigns), in which the channel’s agent calls the people on your lists and talks with them. Caplo does not buy numbers in your carrier account or change your carrier account beyond what you configure yourself.

## How a call reaches your agent

A Caplo number is already routed to Caplo. For your own number:

1. A caller dials your Twilio or Telnyx number.
2. Your carrier sends the call over SIP to the address Caplo shows for your account (a Twilio Elastic SIP trunk or a Telnyx FQDN connection).
3. Caplo checks that the number is connected to an active phone channel in your workspace, then starts a conversation on the release that channel serves.
4. The agent speaks its greeting, listens, and answers by voice until the call ends or is transferred.

Each call is one conversation. It appears under **Conversations** with the channel’s name, so you can read the transcript. See [Conversations inbox](/operate/conversations-inbox/).

## Before you start

* **Phone channels are enabled per workspace.** If **Caplo number**, **Twilio** or **Telnyx** shows **not available** when you create the channel, or connecting a carrier account fails, ask [Caplo support](/resources/support/) to enable phone numbers for your workspace.
* A number: a Caplo number, which needs a Standard, Pro, Business or Enterprise plan, or a Twilio or Telnyx account with at least one voice-capable phone number. Your carrier bills you for its number and the call minutes.
* A published agent release. See [Publish an agent](/agents/publishing/).
* A role that can manage integrations (Owner, Admin or Developer) to buy a Caplo number or connect the carrier account, and one that can configure channels (Owner, Admin or Builder) to create the channel.

## Choose a number

A **Caplo number** is the quickest start: you choose it while creating the channel, and Caplo provides and routes it, so there is no carrier account to set up. It has a monthly price, and Pro and Business include some numbers; see [Phone numbers](/billing/how-billing-works/#phone-numbers). Calls on it use [phone minutes](/billing/how-billing-works/#phone-minutes), at the carrier’s cost; incoming calls in Pakistan are free. It can only call and transfer to numbers in its own country. Each number in the list says whether it **Can transfer calls** to a person or takes **Incoming calls only**. Pakistani Caplo numbers are Lahore (+92 42) numbers by default; ask [Caplo support](/resources/support/) for a Karachi or Islamabad number.

To keep numbers you already have, bring them from Twilio or Telnyx. Both carriers work the same way once connected. Pick the one where your numbers already are.

|                                | Twilio                                                                         | Telnyx                                                                       |
| ------------------------------ | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| What you connect               | Account SID, an API key and the account’s Auth Token                           | An API v2 key and the account’s public key                                   |
| Where calls are routed         | An Elastic SIP trunk with Caplo’s origination URI                              | An FQDN SIP connection to Caplo’s SIP host, with credentials Caplo gives you |
| Account limits                 | US1 region accounts only                                                       | None specific to Caplo                                                       |
| Number checks                  | When you connect, rotate credentials or select **Refresh account and numbers** | Automatically about once an hour, and when you refresh                       |
| Extra setup for warm transfers | A termination SIP URI and a credential list on the trunk                       | The connection must be allowed to place outbound calls                       |

Setup guides: [Connect a Twilio number](/channels/phone/twilio/) and [Connect a Telnyx number](/channels/phone/telnyx/).

## Set up a phone channel

1. **For your own number, connect your carrier account** in **Channels** then **Channel accounts**, and route your number to Caplo as the carrier guide describes. When **Connection details** lists the number as **Ready to connect**, it is ready. Skip this step for a Caplo number.

2. **Create the channel.** In **Channels** (under **Deploy**), select **Create channel** and choose **Telephone**. Enter a **Channel name**, choose the **Agent** and **Agent version**, then select **Set up connection**.

3. On **Phone connection**, choose the **Voice provider** and the **Phone number**, then select **Continue**:

   * **Caplo number**: search by digits, then choose one of **This workspace’s numbers**, or one under **Available to buy** and select **Buy number**. The number is yours from then on, charged each day until you release it. Only numbers no other channel uses can be chosen.
   * **Twilio** or **Telnyx**: choose the connected account and the number. Only verified numbers that no other channel uses can be chosen.

4. On **Conversation**, optionally choose who the line can pass callers to (see [Pass callers to a person](#pass-callers-to-a-person)), then select **Create channel**.

5. Caplo creates the number’s route, usually within a minute. For a carrier number, it shows **Provisioning** and then **Ready** under **Number routes** in the SIP connection panel.

6. **Call the number.** You should hear the agent’s greeting. Check the call in **Conversations**. Discovering a number does not prove that audio works both ways, so always make a real test call before you give the number to customers.

The provider and the number are fixed once the channel exists. To have a different agent answer the same number, change the channel’s release or agent instead.

### Change the release a number serves

**Console**

Open the channel in **Channels** and select **Update to** the newest release, or **Change version** to pick any release or another agent. New calls use the new release; calls in progress keep theirs. See [Channels](/channels/).

**CLI**

Phone channels are named `caplo/<name>` for a Caplo number, `twilio/<name>` or `telnyx/<name>`:

```plaintext
caplo channel list
caplo channel deploy "caplo/Support line"
caplo channel deploy "twilio/Support line"
caplo channel deploy "telnyx/Support line" --agent "Support Desk@1.4.0"
caplo channel rollback "twilio/Support line"
```

See [`caplo channel deploy`](/reference/cli/channel/#caplo-channel-deploy).

To change who the line can pass callers to later, open the channel and select **Configure** on its phone entry point.

## Keep your existing number

You don’t have to give customers a new number. Keep the one you have, on a mobile, a landline, an office phone system or an internet company’s SIP trunk, and forward its calls to your Caplo, Twilio or Telnyx number. Your number stays with your phone company.

1. Create the phone channel, then open **Configure** and, under **Do customers already call another number?**, enter your existing number.

2. Turn on forwarding on the existing number, to the channel’s number with its country code:

   | Your existing number                       | Only calls you don’t take (recommended)                                                                                | Every call                     | Turn it off         |
   | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------ | ------------------- |
   | Mobile phone                               | Dial `**004*+15550100142#`                                                                                             | Dial `**21*+15550100142#`      | `##004#` or `##21#` |
   | Landline, office phone system or SIP trunk | Ask your phone company, or whoever runs the phone system, to forward unanswered and busy calls to the channel’s number | Ask them to forward every call | Ask them            |

   The first choice rings your phone as usual, and the agent answers when you don’t pick up, are busy or are switched off. Some networks use other codes, or a call forwarding page in the phone’s settings.

3. Ask your phone company to pass on the **original caller’s number**. Otherwise every call shows your own number, and the agent has to ask callers for theirs.

4. Call your existing number from another phone. The agent should answer.

* Your phone company charges the forwarded part of each call. Use a channel number in the same country as your existing number, or each call is charged as international.
* **If every call is forwarded, don’t use that same number as a person to pass callers to**: the call would come back to the agent. Use another phone, or forward only the calls you don’t take. **Test** under **People to call** tells you when this happens.
* A SIP trunk from another company can’t be connected to Caplo directly. Only Twilio and Telnyx accounts and Caplo numbers can.

## Voice settings for phone calls

How the agent listens and speaks is set on the agent, under **Advanced settings** then **Voice**, so it is the same on the phone and in the website widget. [Voice and speech](/providers/voice-and-speech/) explains every setting. On the phone, these matter most:

* **Call language** and **Speech recognition**: callers are understood only in the agent’s call language. Test with real phone audio, which is lower quality than a browser microphone.
* **Greeting**: the caller hears the agent’s greeting as soon as the call connects. Keep it short.
* **Fixed lines**: the transfer, transfer failed, time limit and silence lines are what callers hear at those moments. The **Continue in chat line** never plays on a phone call.
* **Silence check after** and **End call after**: with the defaults, a silent caller hears “Are you still there?” after 15 seconds and the call ends 10 seconds later.
* **Typing sound while working**: plays a soft typing sound while the agent looks something up, so the caller does not hear dead air.
* **Start replies early** and a **Realtime model** make replies start sooner.

Callers can interrupt the agent at any time. The agent stops speaking, and its next reply knows how much of the interrupted answer the caller actually heard.

To let the agent hang up when the caller is done, allow the **End call** action on the agent. See [Hand off to a person or end a call](/agents/handoff-and-end-actions/).

Voice changes reach callers after you publish a release and update the channel to it.

## Pass callers to a person

The agent can pass a caller to the right person or team on their own phone. It needs both:

* The agent allows the **Transfer to a human** action in a published release. See [Hand off to a person or end a call](/agents/handoff-and-end-actions/).
* The channel has at least one person or team to pass callers to.

Without anyone on the channel, the call stays with the agent. Phone calls cannot be taken over from the console.

### People to call

Save each person or team once, then use them on any phone line, website or [robot call](/automations/robot-calls/).

1. Open **Human handoff** and select **Add person or team** under **People to call**.

2. Enter a **Name** (for example “Front desk”), a **Phone number**, and **Send callers here when** (for example “They want to book, change or cancel a visit”). The agent uses the name and this text to choose, so make them different for each person.

3. Add what you need:

   * **Backup number**: up to 2 more numbers, rung in order when the one before does not answer.
   * **Extension**: digits dialed after a switchboard answers.
   * **Working hours**: a time zone, weekly hours and holidays. Outside them the person is never rung, and the agent can say when they are back. Without hours, they are always available.
   * **Transfer type**: **Tell them who is calling first** (a warm transfer) unless you choose **Connect the caller straight away** (a cold one).

4. Save, then select **Test** beside the person. Caplo rings the number; pressing 1 marks it as working.

5. On the phone channel, tick the people this line can pass callers to and put them in order. The first one is used when a caller only asks for “a person”. A line can have up to 10 people.

Any phone works: a mobile, a landline, or the number of an office phone system, with an extension if it needs one. It does not have to be connected to Caplo. You can also choose one of your connected Twilio, Telnyx or Caplo numbers instead of typing one. A number that an agent answers cannot be used, because the caller would come back to the AI. A Caplo number can only ring numbers in its own country, and only a number that **Can transfer calls**.

Changing a person’s number works from the next call, with nothing to publish.

### Transfer types

The console calls a warm transfer **Tell them who is calling first** and a cold transfer **Connect the caller straight away**.

|                              | Cold                                         | Warm                                                                                                         |
| ---------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Number                       | Phone number or SIP address, without backups | Phone number, with backups and an extension                                                                  |
| What the caller hears        | The transfer line, then hold music           | The transfer line, then hold music                                                                           |
| What your team hears         | A normal incoming call                       | A briefing with the agent’s reason for the transfer and the caller’s number, then “Press 1 to take the call” |
| When the caller is connected | As soon as your team answers                 | When the person presses 1                                                                                    |
| How it works                 | Your carrier transfers the call (SIP REFER)  | Caplo calls the person through your carrier, then joins them to the caller                                   |

Warm is the default: the person knows why the call is coming, and voicemail can never take the caller, because nobody presses 1. Each number rings for up to 30 seconds. The briefing plays at most twice, with 10 seconds after each to press 1, and longer behind an extension. Edit the briefing with the **Warm transfer briefing** line in the agent’s voice settings; `{reason}` and `{caller}` are filled in for you.

If a number does not answer, is busy or declines, the person’s next number rings while the caller stays on hold music. When no number is left, the caller hears the **Transfer failed line** and the agent carries on: it can offer someone else or a call back.

### Call back requests

When nobody can take the call, the agent can record that the caller wants a call back, who should call and a time the caller asked for. Your team is notified, and the conversation shows **Needs a call back** in **Conversations** until someone selects **Mark as called**. Caplo does not make this call for you.

### Check the line

Your carrier must allow transfers on the number. Under the list of people, the channel says **Ready to transfer** or what to change. See the carrier guide for the settings: [Twilio](/channels/phone/twilio/#transfers) or [Telnyx](/channels/phone/telnyx/#transfers).

## Maximum call duration

Every call has a time limit, set for the whole workspace in **Settings** then **Data & privacy** under **Voice calls**. It is 60 minutes unless you change it, and you can set 5 to 240 minutes. Owners and Admins can change it. See [Data and privacy](/operate/data-and-privacy/).

* One minute before the limit, the caller hears the **Time limit warning line**.
* At the limit, the caller hears the **Time limit goodbye line** and the call ends. A transfer already in progress finishes first.
* A change applies to calls that start after it.

After a warm transfer connects, the conversation between the caller and your team is no longer timed by this setting, but no phone call can last longer than about four hours.

## What callers hear when something goes wrong

| Situation                                                                                                           | What the caller hears                                                               |
| ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| The number has no phone channel, or its route is not **Ready**                                                      | Caplo does not answer; the caller gets your carrier’s failed-call treatment.        |
| The channel is paused, the carrier account is turned off, the release was revoked, or Caplo is at its call capacity | The call is disconnected without a message.                                         |
| A Twilio number has not been checked for 24 hours                                                                   | The call is disconnected without a message. Select **Refresh account and numbers**. |
| A reply cannot be produced right now                                                                                | The **Unavailable line**, then the agent keeps listening.                           |
| A reply fails                                                                                                       | The **Error line**, then the agent keeps listening.                                 |
| A speech provider refuses your own key                                                                              | The call ends. Check the key under **Settings** then **Model & voice keys**.        |
| The caller stays silent                                                                                             | The **Silence check line**, then the **Silence goodbye line**, and the call ends.   |

Fixed lines left empty use the platform’s wording, shown as placeholders in the agent’s voice settings.

## Costs

A phone call is billed in two places:

* **Caplo** charges the platform fee for a voice conversation, one per call and one more for each further 20 agent replies, plus speech recognition, spoken characters and model tokens for providers set to **Caplo Managed**. See [How your bill works](/billing/how-billing-works/) and [what affects the cost of a call](/providers/voice-and-speech/#what-affects-cost).
* **Your carrier** bills your Twilio or Telnyx account directly for the number, the inbound call minutes, transferred calls, [robot calls](/automations/robot-calls/) and campaign calls. A warm transfer, a robot call or a campaign call places an outbound call from your account; during a warm transfer the caller’s inbound call stays open while they talk to your team.

On a Caplo phone number there is no carrier bill: Caplo charges [phone minutes](/billing/how-billing-works/#phone-minutes) at the carrier’s cost for each started minute, inbound and outbound, including a transfer. The number’s own fee is in [Phone numbers](/billing/how-billing-works/#phone-numbers).

Shorter silence timings, a lower maximum call duration and short spoken replies all reduce the cost of a call.

## Limits

| Limit               | Value                                                                                                                                                                                                                                                                                                                                                           |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Call direction      | A phone channel answers incoming calls. Calls to customers are [robot calls](/automations/robot-calls/) and [phone call campaigns](/campaigns/run-a-campaign/#phone-call-campaigns).                                                                                                                                                                            |
| Numbers per channel | One. A number can serve only one channel at a time, and the provider and number cannot be changed after the channel is created.                                                                                                                                                                                                                                 |
| Simultaneous calls  | Your plan’s **Phone calls at once**, shown in [Compare plans](/billing/#compare-plans); Pro and Business can add more. A call over that limit is turned away as busy. Campaign calls have their own **Campaign calls at once** and never count against it. Platform capacity is also limited, and a call that arrives when no capacity is free is disconnected. |
| Call length         | 5 to 240 minutes, set per workspace; 60 by default, and never longer than your plan’s longest call.                                                                                                                                                                                                                                                             |
| Write tools         | The caller confirms each change by saying yes or no. Writes that need a verified customer cannot run, because callers are anonymous.                                                                                                                                                                                                                            |
| Caller identity     | Callers are anonymous. The caller’s number is not treated as a verified customer.                                                                                                                                                                                                                                                                               |
| People to call      | 50 in a workspace, 10 on a channel, 3 numbers each. A call rings at most 6 times and the same number at most twice.                                                                                                                                                                                                                                             |
| Deleting            | Twilio and Telnyx channels can be paused but not deleted. A Caplo number’s channel can be removed.                                                                                                                                                                                                                                                              |

Before a write tool runs, the caller hears the change and says yes or no. For a tool with a [`presentation`](/tools/present-results/#confirmation-and-receipt), Caplo reads its title and each field aloud, then asks the caller to say yes to continue or no to cancel. Without one, the caller hears only “Before I go ahead, please confirm this request. Say yes to continue or no to cancel.”, so the agent has to say what will change. See [Write tools](/tools/write-tools/).

## Pause or stop answering a number

Select **Pause channel** on the channel. Caplo then disconnects new calls to the number; calls in progress continue. **Resume channel** takes calls again.

To send the number’s calls somewhere else entirely, route it away from Caplo in your carrier account. See [Remove a Twilio number](/channels/phone/twilio/#remove-a-number) or [Remove a Telnyx number](/channels/phone/telnyx/#remove-a-number).

### Remove a Caplo number

1. Open the channel, select **Configure** on its phone entry point, then **Remove entry point**, and confirm. Calls to the number stop reaching the agent and the channel is removed. Its conversations stay in **Conversations**.
2. To stop paying for the number, open **Usage & billing**, then **Plan & billing**, and select **Release number** next to it under **Phone numbers**. Charges stop from the next day. Another workspace may buy the number later, so you may not get it back.

Until you release it, the number stays in the workspace, and you can choose it again for a new channel.

## Troubleshooting

**The call does not connect, or the caller hears a carrier error.**

* In **Channel accounts**, open the account’s **Connection details**. The number should be **Ready to connect**, and under **Number routes** it should be **Ready**. A blocker next to the number says what to fix.
* Check that the account is turned on and the channel is not paused.
* Check the SIP settings in your carrier account against **Connection details**. Copy the values again rather than typing them.
* For Twilio, select **Refresh account and numbers**: a Twilio number not checked for 24 hours stops taking calls.

**The call connects and then hangs up straight away.** The channel may be paused, the release revoked, or another call may be using your workspace’s call capacity. Try again once other calls have ended. If your speech providers use your own keys, check that the keys still work.

**The caller hears nothing, or the agent does not hear the caller.** This is usually a media setting at the carrier. For Telnyx, enable SRTP and the PCMU (G.711 μ-law) codec on the connection. For Twilio, check the trunk has not been changed since you connected it, then select **Refresh account and numbers**. If the greeting plays but the agent never answers, check that the caller speaks the agent’s **Call language**.

**Transfers fail.** The caller hears the transfer failed line when none of the person’s numbers answers within 30 seconds, nobody presses 1, or the carrier refuses the transfer. The conversation shows who was rung and what happened. Check:

* The agent’s published release allows **Transfer to a human**, and the channel has people to pass callers to.
* The person is inside their working hours, and **Test** reaches their phone.
* The line shows **Ready to transfer**. If not, it says what to change at your carrier.

**Every call shows my own number as the caller.** Your phone company passes on your number when it forwards. Ask it to pass on the original caller’s number, and enter your number under **Do customers already call another number?** so the agent treats those callers as unknown and asks for their number.

**The number is not in the list when creating the channel.** It must be voice-capable, routed to Caplo (an Elastic SIP trunk for Twilio, an FQDN SIP connection for Telnyx), and not already used by another channel. Fix the routing, then select **Refresh account and numbers**.

## Related

[Connect a Twilio number](/channels/phone/twilio/)

[Connect a Telnyx number](/channels/phone/telnyx/)

[Voice and speech](/providers/voice-and-speech/)

[Hand off to a person or end a call](/agents/handoff-and-end-actions/)
