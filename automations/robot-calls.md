# Set up robot calls

> Call customers automatically when your system sends an event, such as a new order or a due invoice. Play a message and read a key, or have an AI agent talk with them. Connect the system, choose the event and the number, set calling hours, test the call and turn it on.

A robot call is a phone call Caplo makes for you when your own system sends an event: a new order, a booked appointment, an invoice that is due. Caplo calls the person in the event from one of your workspace’s numbers. There are two types of call:

| Call type         | What happens on the call                                                                                                                                                                                                 | Good for                                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| **Robocall**      | It says a fixed message filled in with the event’s details, and acts on the key the person presses: it records their answer, connects them to a person on your team, or plays the message again. No AI runs on the call. | A reminder, or a yes or no question.                                                                               |
| **AI agent call** | One of your agents talks with the person. It gets the event’s details, answers their questions and records an answer you define.                                                                                         | A call in which people ask back or explain. See [Have an AI agent make the call](#have-an-ai-agent-make-the-call). |

Either way, the answer is shown in the console and sent back to your system if you gave it an address.

Robot calls are under **Build**, then **Automations** in the console. If you don’t see **Automations**, robot calls are not turned on for your workspace; ask [Caplo support](/resources/support/). The page has three tabs: **Robot calls**, **Events**, which lists every event your systems sent and what became of it, and **Connected systems**.

## How a robot call works

1. Your system sends an event, such as `order.created`, to the address Caplo gives it.
2. Each robot call that is on for that event checks its conditions, such as “only cash on delivery orders”.
3. When the event matches, Caplo reads the phone number from the event and waits until it is inside your calling hours where that person is.
4. Caplo calls from your number. The person hears the message and presses a key, or talks with your agent.
5. Caplo acts on the key or the conversation, sends the answer to your system if you gave it an address, and lists the call under **Every call**.

If they don’t pick up, Caplo calls again as you chose, only within the calling hours.

## Before you start

* **A number that can place calls.** One of:

  * A Twilio or Telnyx number you connected under **Channels**, then **Channel accounts**. A Twilio number needs a termination domain and a Telnyx number an FQDN connection. See [Phone calls](/channels/phone/).
  * A Caplo number that Caplo has allowed to place calls; ask [Caplo support](/resources/support/) to allow one.
  * A WhatsApp number whose channel has **Let the agent call customers back** turned on. The call then rings in WhatsApp, and only after the person allows calls from your business. If they have not, Caplo can ask in an open WhatsApp conversation and waits for a reply. See [WhatsApp calls](/channels/whatsapp/#whatsapp-calls).

  Where you choose **Call from**, the console says why a number cannot place calls yet.

* **A role that can build robot calls.** Owner, Admin and Developer build and test them. Only an Owner or Admin can turn one on and change the workspace’s call limits. Builders, Supervisors, Viewers and Billing members can see robot calls and their calls.

* **People who agreed to be called.** Call only people who agreed to hear from you about the thing the event is about. You confirm it each time you turn a robot call on.

## Create a robot call

**Create robot call** guides you from the first event to a call that is on. It makes a robocall; for an AI agent call, use the [full editor](#build-it-in-the-full-editor).

You can also ask the [console assistant](/get-started/console-assistant/), for example: “When my shop sends a new order, call the customer to confirm it. Press 1 confirms, 2 cancels.” A few things are done only in the console: placing a test call, sending a test answer, showing or replacing a system’s address or secret, changing or deleting a system, changing the workspace limits and erasing a phone number.

1. **Connect.** Open **Automations**, select **Create robot call** and fill in **Name this robot call**. Then say where the events come from: select one of **Your systems**, or give a new one a name, choose the country of phone numbers it sends without a country code, and select **Get its address**.

   Paste the address into your system: a webhook in [Shopify](#connect-a-shopify-store) or [WooCommerce](#connect-a-woocommerce-store), a webhook step in Zapier, Make or n8n, or your own website or app. Then make a test order. While the page says **Waiting for the first event**, it shows up within seconds.

   Nothing to send yet? Select **Paste an example instead**, paste the JSON your system will send and select **Use this example**. It is not kept.

2. **What starts it.** Choose the event. Check **Number to call**, the detail that holds the phone number. Every such event gets a call, unless you add a condition with **Only when…**, such as “payment method is cod”.

3. **What they hear.** Pick a ready-made message under **Start from**, such as **Confirm an order**, **Remind about an appointment**, **A payment is due** or **Delivery is on the way**, or **Start blank**. The ready-made messages are in Urdu; for another language, write your own and change **Language of the call**.

   Choose the number under **Call from**, then edit **The message**. Tap a detail to put it where your cursor is. Select **Listen to this call** to hear it, and **Change what they can press** to change the keys. Pressing 0 always stops these calls.

4. **Turn on.** The page shows the whole call in a few lines. Under **Call me first**, enter your own number and select **Call me** to hear it on your phone. If your system needs the answers, fill in **Your address for answers**.

   Tick **The people in these events agreed to be called about them** and select **Turn on**. Only an Owner or Admin can; until then it stays a draft. Calls start with the next event that matches.

A robot call made this way calls between 09:00 and 20:00 in the person’s own time, and once more after 1 hour when they don’t pick up or press nothing. To change that, and the tries and the limits, select **Change these in the full editor**, or open the robot call later.

## Connect a system

A system is anything that sends you events: your shop, your booking tool, your billing. The guided setup connects one for you. To connect one on its own, open **Automations**, then **Connected systems**, and select **Connect a system**. Give it a name, choose **How it sends events**, and choose the country of phone numbers it sends without a country code.

| How it sends events           | Use it for                                                                                                                                   | How safe it is                                                                               |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| **To one address (simplest)** | Shopify, WooCommerce, Zapier, Make, n8n and any app that can send a webhook. You paste one address and nothing else; no developer is needed. | Less safe: anyone who has the address can send you events. Keep it as private as a password. |
| **Signed by your developer**  | A system your developer writes. Every event is signed with a secret; see [For your developer](#for-your-developer).                          | Safest: nobody can fake an event or send an old one again.                                   |
| **With a secret in a header** | Tools that can set a header but cannot sign.                                                                                                 | Less safe: a copied request could be sent again until its event ID is used.                  |

You can change this later on the system’s page, under **How we check each event**.

Signing in to a shop from Caplo is not available yet. Shopify and WooCommerce send their orders with a webhook you set up once: see [Shopify](#connect-a-shopify-store) and [WooCommerce](#connect-a-woocommerce-store). For any other shop, use its webhook or an app such as Zapier, Make or n8n.

**Show the address or secret again.** Open the system and select **Show address**, or **Show secret** for the other two. An Owner, Admin or Developer can do this at any time, and each showing is recorded. The console assistant never shows it.

**If it leaks,** select **Make a new address** or **Make a new secret**. The old one keeps working for 24 hours so your system can switch; to stop it sooner, select **Stop the old one** with its last characters.

**Check how events are read.** Caplo reads the event’s name and ID from the first event and asks you to confirm them under **How we read your events**.

The system’s page also lists **Event types we have seen**. Select **Create robot call** beside one to build a call for it.

### Connect a Shopify store

1. In Caplo, connect a system **To one address** and copy its address.
2. In the Shopify admin, open **Settings**, then **Notifications**, then **Webhooks**, and select **Create webhook**.
3. Choose the event **Order creation** and the format **JSON**, paste the address as the URL, and save.
4. Place a test order in your shop with your own phone number. It shows up on the system’s page as **orders/create**.

Shopify’s own test notification sends a made-up order, so use a real test order. Phone numbers are optional at checkout in new shops; make them required under **Settings**, **Checkout**, or orders without one are not called.

### Connect a WooCommerce store

1. In Caplo, connect a system **To one address** and copy its address.
2. In WordPress, open **WooCommerce**, then **Settings**, then **Advanced**, then **Webhooks**, and select **Add webhook**.
3. Set **Status** to **Active** and **Topic** to **Order created**, paste the address as the **Delivery URL**, and save. Leave the secret as it is.
4. Place a test order with your own phone number. It shows up on the system’s page as **order.created**.

The answer to a call is shown in Caplo. It does not change the order in your shop by itself: to tag or cancel the order, send the answer to an app such as Zapier with [your address for answers](#create-a-robot-call).

## Have an AI agent make the call

In an AI agent call, one of your agents talks with the person: it opens the call, answers their questions and records what they decided.

1. Start in the full editor. Select **Create robot call**, name it, open **Build it yourself in the full editor** and choose **Confirm an order with an AI agent**. To change a robocall you have, open it and set **Call type** in step **3. The call** to **AI agent call**. The message and keys you wrote are then not kept.

2. Choose the **Agent**. Agents with a published version are listed. Calls use the version that was the latest when you picked it; when a newer one is published, the page offers a button to use it.

3. Write the **Greeting prompt**, up to 2,000 letters: what the agent does when the person answers. The agent speaks first, so tell it how to open the call and why it is calling. Put details of the event in as `{{field}}`. The default prompt greets the person by name, says why you are calling and helps them with it. If asked, the agent says it is an AI assistant.

4. Under **Event details for the agent**, tap the details it may know, up to 50. It gets nothing else from the event, and never the phone number unless you give it. Details named in the prompt are always given. An event that lacks one of them is not called.

5. Optionally, choose **Who the agent can pass the call to**: up to 10 of your saved [people](/channels/phone/#people-to-call). WhatsApp does not allow this, so from a WhatsApp number the agent keeps the call.

6. In step **4. Calling times and limits**, choose what happens at voicemail. The agent leaves a short message, or, with **Also call again after voicemail** ticked, hangs up without one and the person is called again.

7. In step **5. Send the answer to your system**, add the **Answers the agent can record**, up to 8, such as “Confirmed” and “Cancelled”. The agent records the one that fits. Without any, you only learn how the call went.

8. Save the draft, try it with **Call me with my last event**, then turn it on like any robot call.

When the person asks the agent to stop these calls, their number goes on the [calls opt-out list](/campaigns/audiences-and-opt-outs/#calls-opt-outs), as when somebody presses 0 on a robocall. Each AI agent call is also a conversation, so members who can read conversations can open its transcript from the call.

An AI agent call is charged for the AI and speech the agent uses, like any voice conversation, plus the call minutes. The **Cost** card on the robot call’s page says what applies to your plan and number.

## Build it in the full editor

The full editor shows every setting in five numbered steps. Open it from **Build it yourself in the full editor** on the first page of **Create robot call**, from **Change these in the full editor** on the last one, or by selecting a robot call in the list.

1. **When.** Select **Change**, then choose the system under **From** and the event under **The event**. If the system has sent nothing yet, write the event’s name yourself.

   To call only for some events, select **Add a condition** under **Only when**: a field, a test (is, is not, contains, is more than, is less than, is present, is missing) and a value. Every condition must hold, and there can be up to 10. Without conditions, every event of that name starts a call.

2. **Who to call.** Under **The number in**, choose the field of the event that holds the phone number, such as `customer.phone`. A number without a country code is read as a number in the system’s country.

   An event with no valid phone number is not called. Caplo calls only mobile and landline numbers, never premium or toll-free ones, and only in the countries your workspace allows.

3. **The call.** Choose the **Call type**. For an AI agent call, see [above](#have-an-ai-agent-make-the-call). For a robocall:

   Under **What the call says**, write the message, up to 1,000 letters with its details filled in. Put the event’s details in as blanks written `{{field}}`, such as `{{customer.name}}` or `{{order.total}}`; select a field under **Add a field from the event** to insert it. Then choose how each field is said:

   | How each field is said                   | Use it for                           | An event value is said                |
   | ---------------------------------------- | ------------------------------------ | ------------------------------------- |
   | **As written**                           | Names, places, anything as written   | as written                            |
   | **Digit by digit, like an order number** | Order and reference numbers          | `4821` as “4 8 2 1”                   |
   | **As an amount of money**                | Amounts, with their currency         | `1500` in PKR as “1,500 rupees”       |
   | **As a date**                            | A day, from an ISO 8601 date         | `2026-12-08` as “Tuesday, 8 December” |
   | **As a time**                            | A time of day, from an ISO 8601 time | `15:30` as “3:30 PM”                  |

   Money, dates and times can be said in English and Urdu calls. A date in another year is said with its year. An event that is missing a field the message needs, or whose value cannot be said the way you chose, is not called.

   Name every key in the message, such as “Press 1 to confirm your order. Press 2 to cancel it.”, and end with how to stop the calls: “Press 0 to stop these calls.” The page warns you about a key the message never mentions. Choose the **Language of the call** and its voice, then select **Listen to this call** to hear it.

   Under **Change what the keys do**, give keys 1 to 9 one of these:

   * **Answer** records an answer, such as `Confirmed`, and sends it to your system. It can then say a short reply, such as “Thank you, your order is confirmed.”
   * **Connect to a person** puts the caller through to one of your saved [people](/channels/phone/#people-to-call), trying their backup numbers in order. It can say a few words first. The number you call from must be able to connect calls, which a WhatsApp number is not; the page tells you when it cannot.
   * **Play the message again** repeats the message.

   **0 always stops the calls.** Pressing 0 puts the number on your workspace’s [calls opt-out list](/campaigns/audiences-and-opt-outs/#calls-opt-outs), so no robot call, campaign call or WhatsApp call rings it again, and says a short goodbye. You cannot turn this off, so anyone can stop the calls.

   When the person presses a key that does nothing, the call says so and plays the message once more. English and Urdu calls have their own words for this and for the goodbye after 0. For any other language, write both.

4. **Calling times and limits.** Select **Change**, then choose **Call from**: the number that places the calls.

   Set **Calls start at** and **Calls end at**. These are hours in the local time of the person called, worked out from their phone number, not yours. A number that may be in more than one time zone is called only at a time inside the hours in all of them. An event that arrives outside the hours waits for them; if no such time comes in the next 8 days, it is not called.

   Under **If they don’t pick up**, choose what happens when nobody answers, the line is busy or the call fails: **Don’t call again**, **Call again once**, or **Call again up to** 2, 3, 4 or 5 **times**. When you call again, choose **Call again after**: 15 or 30 minutes, 1, 2, 3, 6 or 12 hours, or 1 day. Tick **Also call again when they answer but press nothing** to call those people again too. Until you change it, a robot call calls again once after 1 hour.

5. **Send the answer to your system (optional).** Give an https address under **Your address for answers**. When a call ends, Caplo sends it the result: the event, the outcome and the answer. Under **Details to send back**, tap what your system needs to know whose answer it is, such as the order number, up to 20 details.

   Each result is signed with a key made from the system’s secret, so it can never be mistaken for an event, and Caplo keeps trying for 24 hours if your system is down. **Send a test answer** sends one result marked as a test, and **Show what we send and how to check it** shows the result and code to check its signature.

Select **Save draft** to keep your changes.

### Try it before you turn it on

The page previews the saved draft with the last event of that name your system sent: whether the event meets the conditions, the number it would call and what the person would hear, or what the agent would be told. To try another event, or before your system has sent one, select **Try it with a pasted event** under **Try it**, paste the event and select **Show what it would do**. A preview never calls anyone.

To hear it, enter your own number under **Your phone** and select **Call me with my last event**. Caplo calls you now, at any hour, with the real message and keys or the real agent. Nothing is sent to your system.

### Turn it on

An Owner or Admin ticks **The people in these events agreed to be called about them** in step 4 and selects **Turn on**. Calls start with the next event that matches; events that arrived before it was turned on are not called.

The confirmation is needed each time it is turned on, and the page shows who confirmed it and when. The assistant never confirms it for you: it asks you, and turns the robot call on only after you say they agreed.

## What a robocall costs

A robocall runs no AI, so it costs little: the call minutes (from a Caplo number, [phone minutes](/billing/how-billing-works/#phone-minutes)) and a few seconds of voice. The longer stretches of your message that every call says, 12 or more letters between two details, are voiced once and reused until you change them. Each call voices its own details, such as the customer’s name and the amount, together with the few words around them; a word written onto a detail, like the ’s in `{{customer.name}}'s`, is voiced with it. From a WhatsApp number, Meta bills the call to your WhatsApp Business account.

The **Cost** card on the robot call’s page says what each call is charged for.

## Explain the call before it is turned on

After a preview, describe the whole call in one short paragraph, so that the person who turns it on knows exactly what customers will hear. For a robocall, the assistant uses this shape:

```plaintext
When <event> arrives from <system>, we call the number in <phone field> from <caller number>
between <start> and <end> their time. They hear: "<message as the preview says it>".
Pressing 1 <does>, pressing 2 <does>. Pressing 0 stops these calls.
<what happens if they don't pick up>
```

For each key, say what Caplo does: an **Answer** key sends its answer to your system and says its reply, a **Connect to a person** key puts the caller through to the person you chose, and a **Play the message again** key repeats the message. What happens to the order or invoice after that is up to your system.

Say what happens if they don’t pick up in the console’s own words:

* “If they don’t pick up, we don’t call again.”
* “If they don’t pick up, we call again once after 1 hour.”
* “If they don’t pick up, we call again up to 3 times, 2 hours apart.”

When **Also call again when they answer but press nothing** is ticked, start with “If they don’t pick up or press nothing” instead.

For example:

> When `order.created` arrives from Your shop, we call the number in `customer.phone` from +92 51 1234567 between 9 am and 8 pm their time. They hear: “Hello Ayesha, this is about your order 4 8 2 1 for 1,500 rupees. Press 1 to confirm it. Press 2 to cancel it. Press 0 to stop these calls.” Pressing 1 sends the answer Confirmed to Your shop and says “Thank you, your order is confirmed”, pressing 2 sends Cancelled and says “Your order is cancelled”. Pressing 0 stops these calls. If they don’t pick up, we call again once after 1 hour.

For an AI agent call, say instead which agent talks with them, what the greeting prompt tells it, which details it knows and which answers it can record.

Say what the robot call does not do as well: an event that does not meet the conditions is not called, and a robot call with no address for answers keeps the answers in Caplo only.

## One system, several robot calls

One system can start several robot calls, one for each kind of event it sends. A shop might send `order.created` for a call that confirms the order, `order.shipped` for one that says the delivery is on the way, and `invoice.overdue` for one that reminds about a payment. Each has its own message, keys, hours and tries, and each is turned on and off on its own.

The system’s page shows each event type with the robot calls that use it.

## Safety and limits

* **A call never says abuse, slurs or threats.** When the message, a key’s reply, or what the call says after a wrong key or after 0 has them, the robot call shows the problem and cannot be turned on until you take them out. When a detail an event fills into the message has them, such as a customer name, that event is not called, and **Every call** says why.
* **Consent each time.** Only an Owner or Admin turns a robot call on, and only after confirming that the people in these events agreed to be called. Caplo records who confirmed it and when.
* **US calling rules.** Calls to US numbers follow the same [US calling rules](/campaigns/run-a-campaign/#us-calling-rules) as campaign calls: the legal hours of the person’s state, its holidays and its limits on how often a person is called, counted with your campaign calls. A call that would break them waits until it is allowed.
* **No silent calls.** Caplo rings the person only once the call is ready to speak, so nobody answers into silence.
* **0 stops the calls for good.** A number that pressed 0, or asked the agent to stop, is never called again by any robot call, campaign call or WhatsApp call in your workspace. Numbers on the calls opt-out list for any other reason, such as asking an agent not to call or a Do Not Call file your team imported, aren’t called by robot calls either.
* **Workspace limits.** An Owner or Admin sets them with **Change workspace limits** in step 4: **Calls a day in all**, **Calls a day to one number** across every robot call, **Calls at the same time**, and the **Countries calls may go to**. Until you set them, a workspace makes at most 500 calls a day, 3 a day to one number and 5 at the same time, and calls only the countries set on its systems for numbers without a country code. Your plan sets the most each limit can be. An event that would go over a daily limit is not called.
* **Your data.** Event bodies, phone numbers and messages are erased 30 days after the event arrived. When someone asks you to delete what you keep about them, an Owner or Admin selects **Erase a phone number** on **Every call**: the number is erased at once from its calls and events, and calls to it end. If they pressed 0, they are still never called. See [Data and privacy](/operate/data-and-privacy/).

## Change or turn off a robot call

Changes to a robot call that is on are saved as a draft, and it keeps calling with the version that is on. Select **Turn on with these changes** to use them; it needs the confirmation again. Calls already waiting keep the version they started with.

**Turn off** stops new calls at once. Calls that were waiting end as not called. **Rename** and **Delete** are in **More actions**. Deleting a robot call stops it the same way; its calls stay in **Every call**.

## See every call

**See every call**, on a robot call’s page, and **Every call**, on the **Events** tab, open the list of calls. Each row shows the event, the call type, the person’s number with most digits hidden, the result, and whether the answer reached your system. Search by phone number or event ID, or filter by **Result**. Select a call to see each try.

The **Events** tab of **Automations** shows the same from the other side: every event your systems sent, with the call it started, **No call** when no robot call matched, or **Refused**.

| Result                                                  | Meaning                                                               |
| ------------------------------------------------------- | --------------------------------------------------------------------- |
| The answer, such as **Confirmed**                       | They pressed a key that answers or connects, or the agent recorded it |
| **Answered**                                            | They talked with the agent, which recorded no answer                  |
| **Answered, no key pressed**                            | They picked up and pressed nothing                                    |
| **No answer**, **Busy**, **Voicemail**, **Call failed** | The last try did not reach them                                       |
| **Waiting for WhatsApp permission**                     | The person needs to allow the call in WhatsApp                        |
| **Stopped calls**                                       | They pressed 0, or asked the agent to stop these calls                |
| **Not called**                                          | The call was never made; the reason says why                          |

A call that was not called says why, for example:

| Reason                                                                       | What to do                                                                                    |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| The event had no phone number, or the number is not valid                    | Check the field chosen in step **2. Who to call** and what your system sends                  |
| Calls to that country are not allowed                                        | Add the country in the workspace limits, if you should call it                                |
| The event was missing a field the message needs, or a detail the agent needs | Send the field, or remove its blank from the message or untick the detail                     |
| A field could not be said the way it was set                                 | Send the value in the form chosen, such as an ISO 8601 date, or say it as text                |
| The message or the event had words a call never says                         | Nothing for that event: a call never says abuse, slurs or threats                             |
| No calling hours were left to call in                                        | Widen the calling hours                                                                       |
| This number asked to stop these calls                                        | Nothing: it is on the [calls opt-out list](/campaigns/audiences-and-opt-outs/#calls-opt-outs) |
| The daily limit was reached, or this number already had its calls for today  | Wait, or raise the workspace limits                                                           |
| The robot call was turned off                                                | Turn it on again for new events                                                               |
| The number we call from could not call                                       | Check the number in step **4. Calling times and limits**                                      |
| The agent could not take the call                                            | Check that the agent has a published version that can talk on the phone                       |
| The person declined WhatsApp calls, or the permission request expired        | Nothing: they did not allow calls from your business                                          |

## For your developer

Your system sends each event as an HTTPS `POST` of one JSON object, up to 256 KiB, to the system’s address. This section is for a system set to **Signed by your developer** or **With a secret in a header**; one set to **To one address** needs only the address, whose last part is its secret.

* **Signing.** Send `Caplo-Signature: t=<unix seconds>,v1=<hex HMAC-SHA256 of "<t>.<body>" with the secret>`. A signature more than 5 minutes old is refused. For tools that cannot sign, choose **Secret in a header** under **How we check each event** and send `Authorization: Bearer <secret>` instead, which is less safe. **Show how to sign an event** on the system’s page has the code; for the other two ways the button reads **Show how to send an event**.
* **Event ID and name.** Caplo reads them from the first event, from a field named `id` and one named `event`, `type` or `topic`, and asks you to confirm under **How we read your events**. You can name other fields, or send the headers `Caplo-Event-Id` and `Caplo-Event-Type` instead.
* **Each event once.** The same event id is called once, however often it is sent. Sending the same id with a different body is refused.
* **Answers.** Caplo answers `202` when the event is stored, and `200` for an event it already has or for WooCommerce’s test of the address. On `429` or `503`, send it again after the `Retry-After` seconds.
* **Allowed addresses.** Under **Protection**, select **Choose allowed addresses** to accept events only from your server’s addresses.

Each system keeps a log under **Events received**, with refused requests for 7 days, so you can see why an event was not accepted. Show only those with **Show** > **Refused**.

## Related

* [Phone calls](/channels/phone/): connect the Twilio or Telnyx numbers robot calls are made from.
* [Run a campaign](/campaigns/run-a-campaign/): have an agent call everyone on a list instead of one person for each event.
* [Build with the console assistant](/get-started/console-assistant/): set up robot calls by asking in plain words.
* [Members and roles](/admin/members-and-roles/): who can build, turn on and see robot calls.
