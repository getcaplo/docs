# Phone calls

> Answer calls to a Caplo number or your own Twilio or Telnyx number with an agent, transfer callers to your team, and know what callers hear, what it costs and how to fix common problems.

A phone channel lets customers call an agent. The number is either a **Caplo number** you buy in the console, with nothing to connect, or one from your own Twilio or Telnyx account that you point at Caplo. When someone calls, the agent release the channel serves answers.

A phone channel answers the calls customers make to your number. To call customers, set up [robot calls](/automations/robot-calls/) under **Build**, then **Automations**, which call them when your own system sends an event, such as a new order, and play a message or have an agent talk with them, or run a [phone call campaign](/campaigns/run-a-campaign/#phone-call-campaigns), in which the channel’s agent calls the people on your lists and talks with them. Caplo never buys numbers in your carrier account, and changes that account only when you ask it to, for example with **Set up for me**.

## How a call reaches your agent

A Caplo number is already routed to Caplo. For your own number:

1. A caller dials your Twilio or Telnyx number.
2. Your carrier sends the call over SIP to the address Caplo shows for your account (a Twilio Elastic SIP trunk or a Telnyx FQDN connection).
3. Caplo checks that the number is connected to an active phone channel in your workspace, then starts a conversation on the release that channel serves.
4. The agent speaks its greeting, listens, and answers by voice until the call ends or is transferred.

Each call is one conversation. It appears under **Conversations** with the channel’s name, so you can read the transcript, and listen to the call if it was [recorded](/operate/call-recording/). See [Conversations inbox](/operate/conversations-inbox/).

## Before you start

* **Phone channels are enabled per workspace.** If **Caplo number**, **Twilio** or **Telnyx** shows **not available** when you create the channel, or connecting a carrier account fails, ask [Caplo support](/resources/support/) to enable phone numbers for your workspace.
* A number: a Caplo number, which needs a Standard, Pro, Business or Enterprise plan, or a Twilio or Telnyx account with at least one voice-capable phone number. Your carrier bills you for its number and the call minutes.
* A published agent release. See [Publish an agent](/agents/publishing/).
* A role that can manage integrations (Owner, Admin or Developer) to buy a Caplo number or connect the carrier account, and one that can configure channels (Owner, Admin or Builder) to create the channel.

## Choose a number

A **Caplo number** is the quickest start: you choose it while creating the channel, and Caplo provides and routes it, so there is no carrier account to set up. It has a monthly price, and Pro and Business include some numbers; see [Phone numbers](/billing/how-billing-works/#phone-numbers). Calls on it use [phone minutes](/billing/how-billing-works/#phone-minutes), at the carrier’s cost; incoming calls in Pakistan are free. It can only call and transfer to numbers in its own country. Each number in the list says whether it **Can ring people**, which transfers and **My team first** need. Pakistani Caplo numbers are Lahore (+92 42) numbers by default; ask [Caplo support](/resources/support/) for a Karachi or Islamabad number.

To keep numbers you already have, bring them from Twilio or Telnyx. Both carriers work the same way once connected. Pick the one where your numbers already are.

|                            | Twilio                                                                                       | Telnyx                                                                       |
| -------------------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| What you connect           | Account SID and an API key                                                                   | An API v2 key                                                                |
| Trial accounts             | Cannot be used: Twilio offers SIP trunks only after you upgrade                              | Can call, and be called by, one verified number only                         |
| Where calls are routed     | An Elastic SIP trunk with Caplo’s origination URI                                            | An FQDN SIP connection to Caplo’s SIP host, with credentials Caplo gives you |
| Who sets that up           | Caplo, when you select **Set up for me**, or you                                             | Caplo, when you select **Set up for me**, or you                             |
| Account limits             | US1 region accounts only                                                                     | None specific to Caplo                                                       |
| Number checks              | Automatically about once an hour, and when you refresh                                       | Automatically about once an hour, and when you refresh                       |
| Extra setup to ring people | A termination SIP URI and a credential list on the trunk, and the countries you ring allowed | An outbound voice profile that allows the countries you ring                 |

Setup guides: [Connect a Twilio number](/channels/phone/twilio/) and [Connect a Telnyx number](/channels/phone/telnyx/).

## Set up a phone channel

1. **For your own number, connect your carrier account** in **Channels** then **Channel accounts**, and route your number to Caplo as the carrier guide describes. When **Connection details** lists the number as **Ready to connect**, it is ready. Skip this step for a Caplo number.

2. **Create the channel.** In **Channels** (under **Deploy**), select **Create channel** and choose **Telephone**. Enter a **Channel name**, choose the **Agent** and **Agent version**, then select **Set up connection**.

3. On **Phone connection**, choose the **Voice provider** and the **Phone number**, then select **Continue**:

   * **Caplo number**: search by digits, then choose one of **This workspace’s numbers**, or one under **Available to buy** and select **Buy number**. The number is yours from then on, charged each day until you release it. Only numbers no other channel uses can be chosen.
   * **Twilio** or **Telnyx**: choose the connected account and the number. Only numbers that are set up at the carrier and that no other channel uses can be chosen.

4. On **Conversation**, check the settings, then select **Create channel**. The agent answers every call from then on; to have your own phone or your team ring first, see [Choose who answers first](#choose-who-answers-first).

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

To change who the line can pass callers to, open the channel and select **Configure** beside **Who answers calls**.

## Choose who answers first

By default the agent answers every call. To change that, open the channel and select **Configure** beside **Who answers calls**. The choice is this line’s own; other lines keep theirs. It applies from the next call, with nothing to publish.

| Choice                            | What a caller gets                                                                                                                                                       |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **AI agent, every time**          | The agent answers at once.                                                                                                                                               |
| **My phone first**                | Your phone rings as it does today. The agent answers when you do not pick up, are busy or are switched off. For a number of your own that you forward.                   |
| **My team first**                 | Caplo rings your [people to call](#people-to-call) one after another, for 10 to 30 seconds each. The caller hears ringing. The agent answers when nobody takes the call. |
| **AI agent first, then a person** | The agent answers and [passes the caller on](#pass-callers-to-a-person) when they ask for a person.                                                                      |
| **It depends on the time**        | Your team rings first in the working hours you set. At all other times, holidays included, the agent answers.                                                            |

When your team rings first, whoever picks up hears who is calling and presses 1 to take the call, so voicemail never takes a caller. Caplo rings at most the first four numbers, skips anyone outside their own working hours, and never rings a phone that forwards every call to this line.

* **What it costs.** With **My phone first**, a call you take yourself never reaches Caplo and costs nothing here. With **My team first**, Caplo places a call to your phone, so you pay for two calls while you talk: the customer’s and the one to you. The platform fee for a conversation applies only when the agent speaks. See [Costs](#costs).
* **How it sounds.** A call your team takes through Caplo travels through Caplo’s servers, so each side can hear the other a fraction of a second later than on a direct call. With **My phone first**, a call you take yourself is not affected.

## Keep your existing number

You don’t have to give customers a new number. Keep the one you have, on a mobile, a landline, an office phone system or an internet company’s SIP trunk, and forward its calls to your Caplo, Twilio or Telnyx number. Your number stays with your phone company.

1. Create the phone channel, then select **Configure** beside **Who answers calls**. Under **Which number do customers call?** choose **My own number**, enter it with its country code, choose who should answer first, and save.

2. Caplo shows the code to dial on that phone, or a message to send to your phone company. Until you do this, calls still end at your own phone, and the channel shows **Needs action**. Caplo shows the code only while the line takes calls, never for a paused channel or one still being set up.

   | You chose          | What the phone has to do              | Code on a mobile phone                                      | Turn it off |
   | ------------------ | ------------------------------------- | ----------------------------------------------------------- | ----------- |
   | **My phone first** | Forward only the calls you don’t take | `**004*+15550100142**20#`, where 20 is the seconds it rings | `##004#`    |
   | Any other choice   | Forward every call                    | `**21*+15550100142#`                                        | `##21#`     |

   Choose the network this phone is on. Caplo knows the networks of [these countries](#codes-by-country) and shows the codes each one takes. Where the first digits tell the network, it is already chosen; pick another if the number moved. With several numbers, select the phone you set up now. For an office phone system, a SIP trunk or a landline without codes, Caplo gives you a message for whoever runs it.

3. Ask your phone company to pass on the **original caller’s number**. Otherwise every call shows your own number, and the agent has to ask callers for theirs.

4. Select **Check my test call**, then call your existing number from another phone. Caplo shows each call that arrives and asks whether it was yours.

If you change who answers first later, the phone may need another code. The channel shows **Needs action** with the codes until you have dialed them. When you switch between the two kinds of forwarding, dial both codes in the order shown: the first stops the old one, which would otherwise come back later.

* Your phone company may charge the forwarded part of each call. Use a channel number in the same country as your existing number, or each call is charged as international.
* **If every call is forwarded, that same phone cannot be a person to call on this line**: the call would come straight back. Use another phone, or choose **My phone first**. **Test** under **People to call** tells you when this happens.
* A SIP trunk from another company can’t be connected to Caplo directly. Only Twilio and Telnyx accounts and Caplo numbers can.

### If the phone shows an error

A message such as **Setting Registration Failed** comes from your network, not from Caplo: it refused the code. Open **The phone shows an error?** below the steps, and try in this order:

1. **Forward voice calls only.** The usual code also covers data and fax, and some networks refuse it for that. The code with `*11` asks for voice calls alone, such as `**21*+15550100142*11#`. Dial it where the signal is good.
2. **Dial one kind at a time**, if you forward only the calls you don’t take: `**61*`, `**67*` and `**62*`, one after another.
3. **Use the phone’s own settings.** On an iPhone, open **Settings**, **Apps**, **Phone**, **Call Forwarding**. On a Samsung, open **Phone**, **More options**, **Settings**, **Supplementary services**, **Call forwarding**, **Voice calls**. An iPhone can only forward every call there.
4. **Ask your network** to allow call forwarding on this number. Some networks forward only missed calls. Then choose **My phone first**.

### Unlink your number

To take a number off the line, stop the forwarding on the phone first. Until then its calls still come to Caplo. On the channel, select **Stop or unlink** beside **Call forwarding**, choose the network, and follow the three steps.

1. **Stop it on the phone.** How depends on the phone:

   * **A mobile:** dial the stop code Caplo shows, such as `##21#`. `*#21#` tells you whether it is off. `##002#` stops every kind of forwarding at once, also a voicemail or missed call alert.
   * **A mobile, in its settings:** on an iPhone, open **Settings**, **Apps**, **Phone**, **Call Forwarding**. On a Samsung, open **Phone**, **More options**, **Settings**, **Supplementary services**, **Call forwarding**, **Voice calls**. Turn it off there.
   * **A landline:** dial your phone company’s stop code, such as `#21#` for PTCL or `*73` in North America.
   * **An office phone system or a SIP trunk:** send the message Caplo writes for you to whoever runs it.

2. **Call it to check.** Call the number from another phone. Your own phone should ring.

3. **Take it off the line.** Select **Configure** beside **Who answers calls**, remove the number or choose **This Caplo number**, and save.

If you save first, Caplo shows the stop code right after, and keeps showing **Needs action** until you say that it is stopped.

### Check, stop, or forward only some calls

Each code on a mobile phone has one that shows what is set and one that stops it. Caplo shows them under **Stop or unlink it later** and **Forward only some calls**. These are the standard ones; some networks [have their own](#codes-by-country).

| Which calls                              | Turn on                   | Check   | Stop     |
| ---------------------------------------- | ------------------------- | ------- | -------- |
| Every call                               | `**21*+15550100142#`      | `*#21#` | `##21#`  |
| All missed calls: the three below        | `**004*+15550100142**20#` | `*#61#` | `##004#` |
| When you do not answer, after 20 seconds | `**61*+15550100142**20#`  | `*#61#` | `##61#`  |
| When you are busy, or reject the call    | `**67*+15550100142#`      | `*#67#` | `##67#`  |
| When the phone is off or has no signal   | `**62*+15550100142#`      | `*#62#` | `##62#`  |

* Forwarding every call comes before the others. Dial `##21#` before you use one of them.
* Your phone may show a number you did not enter, most often under **Forward when unreachable**. It usually belongs to your network’s missed call alert or voicemail, which gets your calls while the phone is off. It does no harm while every call is forwarded, and `**004*` or `**62*` replaces it.

### Codes by country

Most mobile networks take the standard codes in the table above. Caplo knows these:

* **Australia:** Telstra, Optus, Vodafone
* **Bahrain:** Batelco, Zain, stc
* **Bangladesh:** Grameenphone, Robi, Cirkle, Banglalink, Teletalk
* **India:** Airtel, Vi, BSNL
* **Ireland:** Vodafone, Three, eir
* **Kuwait:** Zain, Ooredoo, stc
* **Malaysia:** Maxis, CelcomDigi, U Mobile
* **New Zealand:** One NZ, 2degrees
* **Nigeria:** MTN, Airtel, Glo, T2
* **Oman:** Omantel, Ooredoo, Vodafone
* **Pakistan:** Jazz, Zong, Ufone, Onic, Telenor, SCOM
* **Qatar:** Ooredoo, Vodafone
* **Saudi Arabia:** Mobily, Zain
* **Singapore:** Singtel, StarHub, M1
* **South Africa:** Vodacom, MTN, Cell C, Telkom
* **United Arab Emirates:** du
* **United Kingdom:** EE, O2, Vodafone, Three

These have codes of their own. `N` is your Caplo number, as you would dial it inside your country. These codes forward every call; Caplo shows the ones for missed calls too.

| Network                                      | Turn on                 | Stop                    |
| -------------------------------------------- | ----------------------- | ----------------------- |
| AT\&T, Telus, Freedom Mobile                 | `*21*N#`                | `#21#`                  |
| Verizon                                      | `*72N`                  | `*73`                   |
| T-Mobile                                     | `**21*1N#`              | `##21#`                 |
| Rogers, Fido                                 | `*21*N#`                | `##21#`                 |
| Bell                                         | in the phone’s settings | in the phone’s settings |
| US and Canadian phone lines                  | `*72`, a tone, then `N` | `*73`                   |
| e&, stc in Saudi Arabia, and their landlines | `*21*N#`                | `#21#`                  |
| PTCL, BT, eir and Batelco landlines          | `*21*N#`                | `#21#`                  |
| Telstra landline                             | `*21N#`                 | `#21#`                  |
| Jio                                          | `*401*N`                | `*402`                  |
| Spark                                        | `*21*N*11#`             | `#21**11#`              |

For any other country, choose **Mobile phone** for the standard codes, or **Landline or office phone** for a message to your phone company.

* **Some networks forward only inside their own country**, among them AT\&T, Verizon, T-Mobile, Jio, e&, stc in Saudi Arabia, Vodafone in Ireland, One NZ and U Mobile. Caplo warns you when your line’s number is abroad. Use a line with a number in the same country.
* **Prepaid numbers cannot always forward.** Vodafone in the UK and Australia sends their calls to voicemail only, and One NZ does not forward them.
* **Rogers and Fido forward missed calls only while voicemail is off.**
* **India limits forwarding by code since 2024.** If a code does nothing, use the phone’s own settings.
* **For a PTCL landline, first call 1218** and ask for Call Transfer and Forwarding. PTCL decides how long the phone rings.
* Networks change their codes. If one is refused, see [If the phone shows an error](#if-the-phone-shows-an-error).

## Voice settings for phone calls

How the agent listens and speaks is set on the agent, on its **Basics** step under **Advanced settings**: **Speech to text**, **Text to speech**, **Realtime model** and **Call behaviour**. So it is the same on the phone and in the website widget. [Voice and speech](/providers/voice-and-speech/) explains every setting. On the phone, these matter most:

* **Call language** and **Recognition model**: callers are understood only in the agent’s call language. Test with real phone audio, which is lower quality than a browser microphone.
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

5. On the phone channel, select **Configure** beside **Who answers calls**, tick the people this line can ring or pass callers to, and put them in order. The first one is used when a caller only asks for “a person”. A line can have up to 10 people.

Any phone works: a mobile, a landline, or the number of an office phone system, with an extension if it needs one. It does not have to be connected to Caplo. You can also choose one of your connected Twilio, Telnyx or Caplo numbers instead of typing one. A number that an agent answers cannot be used, because the caller would come back to the AI. A Caplo number can only ring numbers in its own country, and only a number that **Can ring people**.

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

## Record calls

A phone channel can record its calls, on plans that include call recording. An Owner or Admin first turns on **Allow voice recording** in **Settings** > **Data & privacy**. Then, on the channel, select **Configure** on the phone entry point, go to the **Conversation** step and tick **Ask callers for permission to record**. The caller hears your notice and answers on the keypad; if they refuse, the call goes on unrecorded. See [Record calls](/operate/call-recording/).

## Maximum call duration

Every call has a time limit, set for the whole workspace in **Settings** then **Data & privacy** under **Voice calls**. It is 60 minutes unless you change it, and you can set 5 to 240 minutes. Owners and Admins can change it. See [Data and privacy](/operate/data-and-privacy/).

* One minute before the limit, the caller hears the **Time limit warning line**.
* At the limit, the caller hears the **Time limit goodbye line** and the call ends. A transfer already in progress finishes first.
* A change applies to calls that start after it.

After a warm transfer connects, the conversation between the caller and your team is no longer timed by this setting, but no phone call can last longer than about four hours.

## What callers hear when something goes wrong

| Situation                                                                                                           | What the caller hears                                                                |
| ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| The number has no phone channel, or its route is not **Ready**                                                      | Caplo does not answer; the caller gets your carrier’s failed-call treatment.         |
| The channel is paused, the carrier account is turned off, the release was revoked, or Caplo is at its call capacity | The call is disconnected without a message.                                          |
| Caplo could not check the carrier account for 24 hours, for example because its API key was deleted                 | The call is disconnected without a message. Select **Reconnect** beside the account. |
| A reply cannot be produced right now                                                                                | The **Unavailable line**, then the agent keeps listening.                            |
| A reply fails                                                                                                       | The **Error line**, then the agent keeps listening.                                  |
| A speech provider refuses your own key                                                                              | The call ends. Check the key under **Settings** then **Model & voice keys**.         |
| The caller stays silent                                                                                             | The **Silence check line**, then the **Silence goodbye line**, and the call ends.    |

Fixed lines left empty use the platform’s wording, shown as placeholders in the agent’s voice settings.

## Costs

A phone call is billed in two places:

* **Caplo** charges the platform fee for a voice conversation, one per call and one more for each further 20 agent replies, plus speech recognition, spoken characters and model tokens for providers set to **Caplo’s key**. See [How your bill works](/billing/how-billing-works/) and [what affects the cost of a call](/providers/voice-and-speech/#what-affects-cost).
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
| Deleting            | A phone channel can be deleted. Its number is then free for another channel.                                                                                                                                                                                                                                                                                    |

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
* If the account shows **Needs action**, select **Reconnect** beside it.

**The call connects and then hangs up straight away.** The channel may be paused, the release revoked, or another call may be using your workspace’s call capacity. Try again once other calls have ended. If your speech providers use your own keys, check that the keys still work.

**The caller hears nothing, or the agent does not hear the caller.** This is usually a media setting at the carrier. For Telnyx, check that the connection still offers the PCMU (G.711 μ-law) codec. For Twilio, check the trunk has not been changed since you connected it, then select **Refresh account and numbers**. If the greeting plays but the agent never answers, check that the caller speaks the agent’s **Call language**.

**Transfers fail.** The caller hears the transfer failed line when none of the person’s numbers answers within 30 seconds, nobody presses 1, or the carrier refuses the transfer. The conversation shows who was rung and what happened. Check:

* The agent’s published release allows **Transfer to a human**, and the channel has people to pass callers to.
* The person is inside their working hours, and **Test** reaches their phone.
* The line shows **Ready to transfer**. If not, it says what to change at your carrier.

**Every call shows my own number as the caller.** Your phone company passes on your number when it forwards. Ask it to pass on the original caller’s number, and enter your number as **My own number** under **Who answers calls** so the agent treats those callers as unknown and asks for their number.

**The number is not in the list when creating the channel.** It must take voice calls and not already be used by another channel. A number marked **not set up yet** can be chosen: select **Set up for me** below it. If you would rather do that yourself, set the number up at the carrier. Then, or after you buy a number there, select **Refresh numbers from Telnyx** or **Refresh numbers from Twilio** below the list.

## Related

[Connect a Twilio number](/channels/phone/twilio/)

[Connect a Telnyx number](/channels/phone/telnyx/)

[Voice and speech](/providers/voice-and-speech/)

[Hand off to a person or end a call](/agents/handoff-and-end-actions/)
