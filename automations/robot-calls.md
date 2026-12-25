# Set up robot calls

> Call customers automatically when your system sends an event, such as a new order or a due invoice. Connect the system, choose the event and the phone number, write the message and keys, set calling hours, preview, explain the call and turn it on.

A robot call is a phone call Caplo makes for you when your own system sends an event: a new order, a booked appointment, an invoice that is due. Caplo calls the person in the event from one of your workspace’s phone numbers, says a fixed message filled in with the event’s details, and acts on the key they press: it records their answer and sends it back to your system, connects them to a person on your team, or plays the message again.

No AI runs on the call. The longer stretches of your message that every call says, 12 or more letters between two details, are voiced once and reused until you change them. Each call voices its own details, such as the customer’s name and the amount, together with the few words around them; a word written onto a detail, like the ’s in `{{customer.name}}'s`, is voiced with it. That is why a robot call costs little: the call minutes (from a Caplo number, [phone minutes](/billing/how-billing-works/#phone-minutes)) and a few seconds of voice. The **Cost** card on the robot call’s page says what each call is charged for.

Robot calls are under **Build**, then **Automations** in the console. If you don’t see **Automations**, robot calls are not turned on for your workspace; ask [Caplo support](/resources/support/).

## How a robot call works

1. Your system sends an event, such as `order.created`, to the address Caplo gives it.
2. Each robot call that is on for that event checks its conditions, such as “only cash on delivery orders”.
3. When the event matches, Caplo reads the phone number from the event and waits until it is inside your calling hours where that person is.
4. Caplo calls from your number. The person hears the message and presses a key.
5. Caplo acts on the key, sends the answer to your system if you gave it an address, and lists the call under **See every call**.

If they don’t pick up, Caplo calls again as you chose, only within the calling hours.

## Before you start

* **A number that can place calls.** A Twilio or Telnyx number you connected under **Channels**, then **Channel accounts**, or a Caplo number that Caplo has allowed to place calls; ask [Caplo support](/resources/support/) to allow one. The robot call’s **Calling times and limits** step lists your numbers and says why one cannot place calls yet; a Twilio number needs a termination domain and a Telnyx number an FQDN connection. See [Phone calls](/channels/phone/).
* **A role that can build robot calls.** Owner, Admin and Developer build and test them. Only an Owner or Admin can turn one on and change the workspace’s call limits. Other members of the console can see robot calls and their calls.
* **People who agreed to be called.** Call only people who agreed to hear from you about the thing the event is about. You confirm it each time you turn a robot call on.

## Set up a robot call

You can do every step in the console, or ask the [console assistant](/get-started/console-assistant/), for example: “When my shop sends a new order, call the customer to confirm it. Press 1 confirms, 2 cancels.” The assistant follows these same steps and shows you the call before anything is turned on. A few things are done only in the console: placing a test call, sending a test answer, showing or replacing a system’s secret, changing or deleting a system, changing the workspace limits and erasing a phone number.

1. **Connect the system that sends your events.**

   A system is anything that sends you events: your shop, your booking tool, your billing. Under **Automations**, in **Systems that send you events**, select **Connect a system**. Give it a name and choose the country of phone numbers it sends without a country code.

   Caplo gives the system an **address** and a **secret**. Your system sends each event to the address, signed with the secret. Give both to your developer; see [For your developer](#for-your-developer).

   The assistant can connect a system for you, but the secret never passes through the chat. Open **Automations**, then the system: each secret that works has its own **Show secret**, which an Owner, Admin or Developer selects to see and copy it. You can show a secret again at any time, and each showing is recorded. If it leaks, select **Make a new secret**: the old one keeps working for 24 hours so your system can switch.

2. **Choose the event that starts the call.**

   Work from a real event whenever you can, so the fields and the preview are real:

   * **An event your system already sent.** The system’s page lists **Event types we have seen**. Select **Make a robot call for it** next to one.
   * **A starting point.** Under **Start a new one**, pick **Confirm an order**, **Remind about an appointment**, **A payment is due**, **Delivery is on the way** or **Start from scratch**.
   * **A sample event, before anything is connected.** Use an example of the JSON your system will send. In the console, save the draft, then under **Try it** select **Try it with a pasted event**, paste it and select **Show what it would do**. Until your system has sent an event, write the event name and field names yourself. Or paste the sample into the assistant’s chat: the assistant designs the call from its fields and previews it with the sample. A pasted sample is not kept.

   In step **1. When**, choose the system under **From** and the event under **The event**. To call only for some events, add conditions under **Only when**: a field, a test (is, is not, contains, is more than, is less than, is present, is missing) and a value. Every condition must hold. Without conditions, every event of that name starts a call.

3. **Choose who to call.**

   In step **2. Who to call**, choose the field of the event that holds the phone number, such as `customer.phone`. A number without a country code is read as a number in the system’s country.

   An event with no valid phone number is not called. Caplo calls only mobile and landline numbers, never premium or toll-free ones, and only in the countries your workspace allows.

4. **Write what the call says.**

   In step **3. The call**, write the message. Put the event’s details in as blanks written `{{field}}`, such as `{{customer.name}}` or `{{order.total}}`; select a field under **Add a field from the event** to insert it. Each call fills the blanks from its own event.

   Then choose how each field is said:

   | Say it as | Use it for                           | An event value is said                |
   | --------- | ------------------------------------ | ------------------------------------- |
   | Text      | Names, places, anything as written   | as written                            |
   | Digits    | Order and reference numbers          | `4821` as “4 8 2 1”                   |
   | Money     | Amounts, with their currency         | `1500` in PKR as “1,500 rupees”       |
   | Date      | A day, from an ISO 8601 date         | `2026-12-08` as “Tuesday, 8 December” |
   | Time      | A time of day, from an ISO 8601 time | `15:30` as “3:30 PM”                  |

   Money, dates and times can be said in English and Urdu calls. A date in another year is said with its year.

   Name every key in the message, such as “Press 1 to confirm your order. Press 2 to cancel it.”, and end with how to stop the calls: “Press 0 to stop these calls.” The page warns you about a key the message never mentions.

   Choose the **Language of the call** and its voice, then select **Listen to this call** to hear it. The message, with its details filled in, can be up to 1,000 letters. An event that is missing a field the message needs, or whose value cannot be said the way you chose, is not called.

5. **Choose what each key does.**

   Under **Change what the keys do**, give keys 1 to 9 one of these:

   * **Answer** records an answer, such as `Confirmed`, and sends it to your system. It can then say a short reply, such as “Thank you, your order is confirmed.”
   * **Connect to a person** puts the caller through to one of your saved [people](/channels/phone/#people-to-call), trying their backup numbers in order. It can say a few words first. The number you call from must be able to connect calls; the page tells you when it cannot.
   * **Play the message again** repeats the message.

   **0 always stops the calls.** Pressing 0 puts the number on your workspace’s [calls opt-out list](/campaigns/audiences-and-opt-outs/#calls-opt-outs), so no robot call, campaign call or WhatsApp call rings it again, and says a short goodbye. You cannot turn this off, so anyone can stop the calls.

   When the person presses a key that does nothing, the call says so and plays the message once more. English and Urdu calls have their own words for this and for the goodbye after 0. For any other language, write both.

6. **Set the calling hours and the tries.**

   In step **4. Calling times and limits**, choose **Call from**: the number that places the calls.

   Then set **Calls start at** and **Calls end at**. These are hours in the local time of the person called, worked out from their phone number, not yours. A number that may be in more than one time zone is called only at a time inside the hours in all of them. An event that arrives outside the hours waits for them; if no such time comes in the next 8 days, it is not called.

   Under **If they don’t pick up**, choose what happens when nobody answers, the line is busy or the call fails: **Don’t call again**, **Call again once**, or **Call again up to** 2, 3, 4 or 5 **times**. When you call again, choose **Call again after**: 15 minutes, 30 minutes, 1 hour, 2, 3, 6 or 12 hours, or 1 day. Tick **Also call again when they answer but press nothing** to call those people again too. Until you change it, a robot call calls again once after 1 hour. Calls go again only within the calling hours.

7. **Send the answer to your system (optional).**

   In step **5. Send the answer to your system**, give an https address. When a call ends, Caplo sends it the result: the event, the outcome and the key’s answer. Each result is signed with a key made from the system’s secret, so it can never be mistaken for an event, and Caplo keeps trying for 24 hours if your system is down. **Send a test answer** sends one result marked as a test, and **Show what we send and how to check it** shows the result and code to check its signature.

8. **Preview it, then test it.**

   Save the draft. The page previews it with the last event of that name your system sent: whether the event meets the conditions, the number it would call and, under **With your last event, the call says**, the message exactly as it will be said. To try another event, or before your system has sent one, select **Try it with a pasted event** under **Try it**, paste the event and select **Show what it would do**. The assistant can preview with a sample you pasted into the chat too. A preview never calls anyone.

   Then, under **Try it**, enter your own phone number and select **Call me with my last event**. Caplo calls you now, at any hour, with the real message and keys. Nothing is sent to your system.

9. **Turn it on.**

   An Owner or Admin ticks **The people in these events agreed to be called about them** and selects **Turn on**. Calls start with the next event that matches; events that arrived before it was turned on are not called.

   The confirmation is needed each time it is turned on, and the page shows who confirmed it and when. The assistant never confirms it for you: it asks you, and turns the robot call on only after you say they agreed.

## Explain the call before it is turned on

After a preview, describe the whole call in one short paragraph, so that the person who turns it on knows exactly what customers will hear. The assistant uses this shape:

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

Say what the robot call does not do as well: an event that does not meet the conditions is not called, and a robot call with no address for answers keeps the answers in Caplo only.

## One system, several robot calls

One system can start several robot calls, one for each kind of event it sends. A shop might send `order.created` for a call that confirms the order, `order.shipped` for one that says the delivery is on the way, and `invoice.overdue` for one that reminds about a payment. Each has its own message, keys, hours and tries, and each is turned on and off on its own.

The system’s page shows each event type with the robot calls that use it.

## Safety and limits

* **A call never says abuse, slurs or threats.** When the message, a key’s reply, or what the call says after a wrong key or after 0 has them, the robot call shows the problem and cannot be turned on until you take them out. When a detail an event fills into the message has them, such as a customer name, that event is not called, and **See every call** says why.
* **Consent each time.** Only an Owner or Admin turns a robot call on, and only after confirming that the people in these events agreed to be called. Caplo records who confirmed it and when.
* **US calling rules.** Calls to US numbers follow the same [US calling rules](/campaigns/run-a-campaign/#us-calling-rules) as campaign calls: the legal hours of the person’s state, its holidays and its limits on how often a person is called, counted with your campaign calls. A call that would break them waits until it is allowed.
* **No silent calls.** Caplo rings the person only once the call is ready to speak, so nobody answers into silence.
* **0 stops the calls for good.** A number that pressed 0 is never called again by any robot call, campaign call or WhatsApp call in your workspace. Numbers on the calls opt-out list for any other reason, such as asking an agent not to call or a Do Not Call file your team imported, aren’t called by robot calls either.
* **Workspace limits.** An Owner or Admin sets them with **Change workspace limits** in step 4: **Calls a day in all**, **Calls a day to one number** across every robot call, **Calls at the same time**, and the **Countries calls may go to**. Until you set them, a workspace makes at most 500 calls a day, 3 a day to one number and 5 at the same time, and calls only the countries set on its systems for numbers without a country code. Your plan sets the most each limit can be. An event that would go over a daily limit is not called.
* **Your data.** Event bodies, phone numbers and messages are erased 30 days after the event arrived. When someone asks you to delete what you keep about them, an Owner or Admin selects **Erase a phone number** on **See every call**: the number is erased at once from its calls and events, and calls to it end. If they pressed 0, they are still never called. See [Data and privacy](/operate/data-and-privacy/).

## Change or turn off a robot call

Changes to a robot call that is on are saved as a draft, and it keeps calling with the version that is on. Select **Turn on with these changes** to use them; it needs the confirmation again. Calls already waiting keep the version they started with.

**Turn off** stops new calls at once. Calls that were waiting end as not called. Deleting a robot call stops it the same way; its calls stay in **See every call**.

## See every call

**See every call** lists each call: the robot call, the event, the person’s number with most digits hidden, and what happened.

| What happened                            | Meaning                                      |
| ---------------------------------------- | -------------------------------------------- |
| The key’s answer, such as **Confirmed**  | They pressed a key that answers or connects  |
| **Answered, no key pressed**             | They picked up and pressed nothing           |
| **No answer**, **Busy**, **Call failed** | The last try did not reach them              |
| **Stopped calls**                        | They pressed 0                               |
| **Not called**                           | The call was never made; the reason says why |

A call that was not called says why, for example:

| Reason                                                                      | What to do                                                                                    |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| The event had no phone number, or the number is not valid                   | Check the field chosen in **Who to call** and what your system sends                          |
| Calls to that country are not allowed                                       | Add the country in the workspace limits, if you should call it                                |
| The event was missing a field the message needs                             | Send the field, or remove its blank from the message                                          |
| A field could not be said the way it was set                                | Send the value in the form chosen, such as an ISO 8601 date, or say it as text                |
| The message or the event had words a call never says                        | Nothing for that event: a call never says abuse, slurs or threats                             |
| No calling hours were left to call in                                       | Widen the calling hours                                                                       |
| This number asked to stop these calls                                       | Nothing: it is on the [calls opt-out list](/campaigns/audiences-and-opt-outs/#calls-opt-outs) |
| The daily limit was reached, or this number already had its calls for today | Wait, or raise the workspace limits                                                           |
| The robot call was turned off                                               | Turn it on again for new events                                                               |
| The number we call from could not call                                      | Check the number in **Calling times and limits**                                              |

## For your developer

Your system sends each event as an HTTPS `POST` of one JSON object, up to 256 KiB, to the system’s address.

* **Signing.** Send `Caplo-Signature: t=<unix seconds>,v1=<hex HMAC-SHA256 of "<t>.<body>" with the secret>`. A signature more than 5 minutes old is refused. For tools that cannot sign, choose **Secret in a header** under **How we check each event** and send `Authorization: Bearer <secret>` instead, which is less safe. **Show how to sign an event** on the system’s page has the code.
* **Event id and name.** Caplo reads them from the first event, from a field named `id` and one named `event`, `type` or `topic`, and asks you to confirm under **How we read your events**. You can name other fields, or send the headers `Caplo-Event-Id` and `Caplo-Event-Type` instead.
* **Each event once.** The same event id is called once, however often it is sent. Sending the same id with a different body is refused.
* **Answers.** Caplo answers `202` when the event is stored. On `429` or `503`, send it again after the `Retry-After` seconds.
* **Allowed addresses.** Under **Protection**, you can accept events only from your server’s addresses.

Each system keeps a log under **Events received**, with refused requests for 7 days, so you can see why an event was not accepted.

## Related

* [Phone calls](/channels/phone/): connect the Twilio or Telnyx numbers robot calls are made from.
* [Build with the console assistant](/get-started/console-assistant/): set up robot calls by asking in plain words.
* [Members and roles](/admin/members-and-roles/): who can build, turn on and see robot calls.
